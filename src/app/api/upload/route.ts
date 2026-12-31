import { getUser } from "@/lib/session";

const MAX_BYTES = 4 * 1024 * 1024;
const TYPES = ["image/jpeg", "image/png", "image/webp", "image/gif"];

/** Passes a photo on to imgbb. The key stays on the server. */
export async function POST(request: Request) {
  const fail = (status: number, message: string) => Response.json({ message }, { status });
  if (!(await getUser())) return fail(401, "Please log in first.");
  const key = process.env.IMGBB_API_KEY?.trim();
  if (!key) return fail(503, "Image upload is not set up yet. Please paste an image link instead.");

  const file = (await request.formData().catch(() => null))?.get("image");
  if (!(file instanceof File)) return fail(400, "Please choose an image.");
  if (!TYPES.includes(file.type)) return fail(400, "Please use a JPG, PNG, WebP or GIF image.");
  if (file.size > MAX_BYTES) return fail(413, "This image is larger than 4 MB. Please choose a smaller one.");

  const body = new FormData();
  body.set("key", key);
  body.set("image", file);
  const res = await fetch("https://api.imgbb.com/1/upload", {
    method: "POST",
    body,
    signal: AbortSignal.timeout(25_000),
  }).catch(() => null);
  const data = await res?.json().catch(() => null);
  const url: unknown = data?.data?.image?.url ?? data?.data?.url;
  if (!res?.ok || typeof url !== "string") return fail(502, "The image could not be uploaded. Please try again.");
  return Response.json({ url });
}
