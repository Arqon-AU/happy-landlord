import { getCurrentUserProfile, handleApi } from "@/src/features/auth/server/access";
import { assertSameOrigin, readJsonObject } from "@/src/features/auth/server/request";
import { getSignedProfileImageUrl, updateMyProfile, uploadMyAvatar } from "@/src/features/profile/server/profile";

export function GET() {
  return handleApi(async () => {
    const actor = await getCurrentUserProfile();
    return Response.json({ profile: actor.profile, imageUrl: await getSignedProfileImageUrl(actor.userId, actor.profile.profile_image) }, { headers: { "Cache-Control": "no-store" } });
  });
}

export function PATCH(request: Request) {
  return handleApi(async () => {
    assertSameOrigin(request);
    const body = await readJsonObject(request);
    if (typeof body.fullName !== "string" || (body.email !== null && typeof body.email !== "string")) {
      return Response.json({ error: "Invalid profile update." }, { status: 400 });
    }
    return Response.json(await updateMyProfile({ fullName: body.fullName, email: body.email }));
  });
}

export function POST(request: Request) {
  return handleApi(async () => {
    assertSameOrigin(request);
    const form = await request.formData();
    const file = form.get("avatar");
    if (!(file instanceof File)) return Response.json({ error: "Choose a JPEG image." }, { status: 400 });
    return Response.json(await uploadMyAvatar(file));
  });
}
