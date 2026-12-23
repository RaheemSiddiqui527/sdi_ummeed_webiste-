import crypto from "node:crypto";
import { NextResponse } from "next/server";
import {
  getSupabaseServiceClient,
  isEventsAdminAuthenticated,
} from "@/lib/eventsAdminAuth";

const IMAGE_BUCKET = "event-images";
const VIDEO_BUCKET = "event-videos";

const MAX_IMAGE_BYTES = 5 * 1024 * 1024;
const MAX_VIDEO_BYTES = 50 * 1024 * 1024;

const IMAGE_MIME = new Map([
  ["image/jpeg", "jpg"],
  ["image/png", "png"],
  ["image/webp", "webp"],
]);

const VIDEO_MIME = new Map([
  ["video/mp4", "mp4"],
  ["video/webm", "webm"],
  ["video/quicktime", "mov"],
]);

async function ensurePublicBucket(supabase, bucketName, maxBytes, mimeTypes) {
  const { data: buckets } = await supabase.storage.listBuckets();
  const hasBucket = (buckets || []).some((b) => b.name === bucketName);
  if (hasBucket) return null;

  const { error } = await supabase.storage.createBucket(bucketName, {
    public: true,
    fileSizeLimit: maxBytes,
    allowedMimeTypes: mimeTypes,
  });
  return error || null;
}

export async function POST(request) {
  const authenticated = await isEventsAdminAuthenticated();
  if (!authenticated) {
    return NextResponse.json({ error: "Unauthorized." }, { status: 401 });
  }

  const supabase = getSupabaseServiceClient();
  if (!supabase) {
    return NextResponse.json(
      { error: "SUPABASE_SERVICE_ROLE_KEY is missing on the server." },
      { status: 503 }
    );
  }

  try {
    const formData = await request.formData();
    const file = formData.get("file");

    if (!file || typeof file === "string") {
      return NextResponse.json({ error: "Please choose a photo or video file." }, { status: 400 });
    }

    const imageExt = IMAGE_MIME.get(file.type);
    const videoExt = VIDEO_MIME.get(file.type);

    if (!imageExt && !videoExt) {
      return NextResponse.json(
        { error: "Supported formats: JPG, PNG, WebP images or MP4, WebM, MOV videos." },
        { status: 400 }
      );
    }

    const isVideo = Boolean(videoExt);
    const maxBytes = isVideo ? MAX_VIDEO_BYTES : MAX_IMAGE_BYTES;

    if (file.size > maxBytes) {
      return NextResponse.json(
        {
          error: isVideo
            ? "Video file must be 50 MB or smaller."
            : "Image file must be 5 MB or smaller.",
        },
        { status: 400 }
      );
    }

    const bucketName = isVideo ? VIDEO_BUCKET : IMAGE_BUCKET;
    const allowedMimes = Array.from((isVideo ? VIDEO_MIME : IMAGE_MIME).keys());

    const bucketErr = await ensurePublicBucket(supabase, bucketName, maxBytes, allowedMimes);
    if (bucketErr) {
      console.error("Create bucket error:", bucketErr.message);
      return NextResponse.json(
        { error: `Could not initialize ${bucketName} storage bucket.` },
        { status: 500 }
      );
    }

    const ext = isVideo ? videoExt : imageExt;
    const prefix = isVideo ? "videos" : "posters";
    const bytes = Buffer.from(await file.arrayBuffer());
    const filePath = `${prefix}/${new Date().toISOString().slice(0, 10)}/${crypto
      .randomBytes(8)
      .toString("hex")}.${ext}`;

    const { error: uploadErr } = await supabase.storage
      .from(bucketName)
      .upload(filePath, bytes, {
        contentType: file.type,
        cacheControl: "31536000",
        upsert: false,
      });

    if (uploadErr) {
      console.error("Upload event media error:", uploadErr.message);
      return NextResponse.json(
        {
          error: `${
            isVideo ? "Video" : "Image"
          } upload failed. You can also paste an external URL instead.`,
        },
        { status: 500 }
      );
    }

    const { data: publicUrlData } = supabase.storage.from(bucketName).getPublicUrl(filePath);
    const url = publicUrlData?.publicUrl || "";

    return NextResponse.json({
      ok: true,
      mediaType: isVideo ? "video" : "image",
      url,
      imageUrl: url,
    });
  } catch (err) {
    console.error("Upload API error:", err);
    return NextResponse.json({ error: "Invalid file upload request." }, { status: 400 });
  }
}
