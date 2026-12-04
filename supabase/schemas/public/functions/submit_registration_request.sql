CREATE OR REPLACE FUNCTION public.submit_registration_request (
  p_user_id   uuid,
  p_admin_ids uuid[],
  p_full_name text   DEFAULT NULL::text,
  p_message   text   DEFAULT NULL::text
)
  RETURNS uuid
  LANGUAGE plpgsql
  SET search_path TO ''
  AS $function$
DECLARE
    v_request_id uuid;
    v_status text;
BEGIN
    INSERT INTO public.profiles (id)
    VALUES (p_user_id)
    ON CONFLICT (id) DO NOTHING;

    SELECT status
    INTO v_status
    FROM public.profiles
    WHERE id = p_user_id
    FOR UPDATE;

    IF v_status = 'approved' THEN
        RAISE EXCEPTION
            'User is already approved';
    END IF;

    SELECT id
    INTO v_request_id
    FROM public.registration_requests
    WHERE profile_id = p_user_id
      AND status = 'pending';

    -- Return existing pending request.
    IF v_request_id IS NOT NULL THEN
        RETURN v_request_id;
    END IF;

    UPDATE public.profiles
    SET status = 'pending'
    WHERE id = p_user_id;

    INSERT INTO public.registration_requests (
        profile_id,
        requested_role,
        status,
        user_message
    )
    VALUES (
        p_user_id,
        'sales_agent',
        'pending',
        p_message
    )
    RETURNING id INTO v_request_id;

    INSERT INTO public.notifications (
        recipient_user_id,
        title,
        body,
        type,
        metadata,
        created_by
    )
    SELECT DISTINCT
        admin_id,
        'New Sales Agent Request',
        CASE
            WHEN nullif(trim(p_full_name), '') IS NOT NULL
            THEN p_full_name ||
                ' has requested Sales Portal access.'
            ELSE
                'A user has requested Sales Portal access.'
        END,
        'USER_REGISTRATION_REQUESTED',
        jsonb_build_object(
            'registration_request_id',
            v_request_id
        ),
        p_user_id
    FROM unnest(p_admin_ids) AS admins(admin_id)
    WHERE admin_id IS NOT NULL;

    RETURN v_request_id;
END;
$function$;

GRANT EXECUTE ON FUNCTION "public"."submit_registration_request"(uuid, uuid[], text, text) TO "service_role";

REVOKE ALL ON FUNCTION "public"."submit_registration_request"(uuid, uuid[], text, text) FROM "postgres";

GRANT EXECUTE ON FUNCTION "public"."submit_registration_request"(uuid, uuid[], text, text) TO "postgres";

REVOKE ALL ON FUNCTION "public"."submit_registration_request"(uuid, uuid[], text, text) FROM PUBLIC, "anon", "authenticated";
