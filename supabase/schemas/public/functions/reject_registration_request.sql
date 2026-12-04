CREATE OR REPLACE FUNCTION public.reject_registration_request (
  p_request_id uuid,
  p_admin_id   uuid,
  p_admin_note text DEFAULT NULL::text
)
  RETURNS void
  LANGUAGE plpgsql
  SET search_path TO ''
  AS $function$
DECLARE
    v_profile_id uuid;
BEGIN
    UPDATE public.registration_requests
    SET
        status = 'rejected',
        admin_note = p_admin_note,
        reviewed_by = p_admin_id,
        reviewed_at = now()
    WHERE id = p_request_id
      AND status = 'pending'
    RETURNING profile_id
    INTO v_profile_id;

    IF NOT FOUND THEN
        RAISE EXCEPTION
            'Pending registration request not found';
    END IF;

    UPDATE public.profiles
    SET status = 'rejected'
    WHERE id = v_profile_id;

    INSERT INTO public.notifications (
        recipient_user_id,
        title,
        body,
        type,
        metadata,
        created_by
    )
    VALUES (
        v_profile_id,
        'Registration Rejected',
        'Your Sales Portal registration has been rejected.',
        'USER_REGISTRATION_REJECTED',
        jsonb_build_object(
            'registration_request_id',
            p_request_id
        ),
        p_admin_id
    );
END;
$function$;

GRANT EXECUTE ON FUNCTION "public"."reject_registration_request"(uuid, uuid, text) TO "service_role";

REVOKE ALL ON FUNCTION "public"."reject_registration_request"(uuid, uuid, text) FROM "postgres";

GRANT EXECUTE ON FUNCTION "public"."reject_registration_request"(uuid, uuid, text) TO "postgres";

REVOKE ALL ON FUNCTION "public"."reject_registration_request"(uuid, uuid, text) FROM PUBLIC, "anon", "authenticated";
