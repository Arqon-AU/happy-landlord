CREATE OR REPLACE FUNCTION public.provision_profile (
  p_user_id uuid
)
  RETURNS public.profiles
  LANGUAGE plpgsql
  SET search_path TO ''
  AS $function$
DECLARE
    v_profile public.profiles;
BEGIN
    INSERT INTO public.profiles (id)
    VALUES (p_user_id)
    ON CONFLICT (id) DO NOTHING;

    SELECT *
    INTO v_profile
    FROM public.profiles
    WHERE id = p_user_id;

    RETURN v_profile;
END;
$function$;

GRANT EXECUTE ON FUNCTION "public"."provision_profile"(uuid) TO "service_role";

REVOKE ALL ON FUNCTION "public"."provision_profile"(uuid) FROM "postgres";

GRANT EXECUTE ON FUNCTION "public"."provision_profile"(uuid) TO "postgres";

REVOKE ALL ON FUNCTION "public"."provision_profile"(uuid) FROM PUBLIC, "anon", "authenticated";
