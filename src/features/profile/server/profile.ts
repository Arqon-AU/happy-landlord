import "server-only";
import { AccessError, getCurrentUserProfile } from "@/src/features/auth/server/access";
import { createClient as createAuthClient } from "@/src/lib/supabase/server";

const BUCKET = "profiles";
const MAX_AVATAR_BYTES = 2 * 1024 * 1024;

export async function getSignedProfileImageUrl(userId: string, path: string | null) {
  if (!path) return null;
  const objectPath = path.replace(/^profiles\//, "");
  if (objectPath !== `${userId}/avatar.jpg`) return null;
  const client = await createAuthClient();
  const { data, error } = await client.storage.from(BUCKET).createSignedUrl(objectPath, 3600);
  if (error) return null;
  return data.signedUrl;
}

export async function updateMyProfile(input: { fullName: string; email: string | null }) {
  const actor = await getCurrentUserProfile();
  const name = input.fullName.trim();
  const email = input.email?.trim().toLowerCase() || null;
  if (name.length < 2 || name.length > 120) throw new AccessError("Enter a name between 2 and 120 characters.", 400);
  if (email && (email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))) {
    throw new AccessError("Enter a valid email address.", 400);
  }
  const { data, error } = await actor.client.from("profiles")
    .update({ full_name: name, email }).eq("id", actor.userId)
    .select("id, full_name, email, phone, profile_image, role, status").single();
  if (error || !data) throw new AccessError("Unable to update your profile.", 503);
  return data;
}

export async function uploadMyAvatar(file: File) {
  const actor = await getCurrentUserProfile();
  if (file.type !== "image/jpeg" || file.size < 1 || file.size > MAX_AVATAR_BYTES) {
    throw new AccessError("Upload a JPEG image under 2 MB.", 400);
  }
  const path = `${actor.userId}/avatar.jpg`;
  const bytes = new Uint8Array(await file.arrayBuffer());
  if (bytes[0] !== 0xff || bytes[1] !== 0xd8 || bytes[bytes.length - 2] !== 0xff || bytes[bytes.length - 1] !== 0xd9) {
    throw new AccessError("Choose a valid JPEG image.", 400);
  }
  const { error: uploadError } = await actor.client.storage.from(BUCKET)
    .upload(path, bytes, { contentType: "image/jpeg", upsert: true, cacheControl: "3600" });
  if (uploadError) throw new AccessError("Unable to upload your image.", 503);
  const { error: profileError } = await actor.client.from("profiles")
    .update({ profile_image: `${BUCKET}/${path}` }).eq("id", actor.userId);
  if (profileError) throw new AccessError("Image uploaded, but your profile could not be updated.", 503);
  return { imageUrl: await getSignedProfileImageUrl(actor.userId, `${BUCKET}/${path}`) };
}
