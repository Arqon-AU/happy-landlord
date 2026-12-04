CREATE TABLE "public"."registration_requests" (
  "id"             uuid                     NOT NULL DEFAULT gen_random_uuid(),
  "profile_id"     uuid                     NOT NULL,
  "requested_role" text                     NOT NULL DEFAULT 'sales_agent'::text,
  "status"         text                     NOT NULL DEFAULT 'pending'::text,
  "admin_note"     text,
  "user_message"   text,
  "reviewed_by"    uuid,
  "reviewed_at"    timestamp with time zone,
  "created_at"     timestamp with time zone NOT NULL DEFAULT now(),
  "updated_at"     timestamp with time zone NOT NULL DEFAULT now(),
  CONSTRAINT "registration_requests_pkey" PRIMARY KEY (id),
  CONSTRAINT "registration_requests_profile_id_fkey" FOREIGN KEY (profile_id) REFERENCES public.profiles(id) ON DELETE CASCADE,
  CONSTRAINT "registration_requests_requested_role_check" CHECK ((requested_role = 'sales_agent'::text)),
  CONSTRAINT "registration_requests_status_check" CHECK ((status = ANY (ARRAY['pending'::text, 'approved'::text, 'rejected'::text])))
);

ALTER TABLE "public"."registration_requests"
  ENABLE ROW LEVEL SECURITY;

CREATE UNIQUE INDEX one_pending_registration_request_per_profile ON public.registration_requests USING btree (profile_id)
  WHERE (status = 'pending'::text);

CREATE TRIGGER registration_requests_updated_at
  BEFORE UPDATE ON public.registration_requests
  FOR EACH ROW
  EXECUTE FUNCTION public.set_updated_at();

GRANT DELETE, INSERT, MAINTAIN, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE ON TABLE "public"."registration_requests" TO "service_role";

REVOKE ALL ON TABLE "public"."registration_requests" FROM "postgres";

GRANT DELETE, INSERT, MAINTAIN, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE ON TABLE "public"."registration_requests" TO "postgres";

REVOKE ALL ON TABLE "public"."registration_requests" FROM "anon", "authenticated";
