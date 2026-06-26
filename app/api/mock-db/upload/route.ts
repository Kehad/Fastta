import { NextRequest, NextResponse } from "next/server";
import fs from "fs";
import path from "path";

export async function POST(req: NextRequest) {
  try {
    const formData = await req.formData();
    const file = formData.get("file") as File;
    const bucket = (formData.get("bucket") as string) || "general";
    const filePath = (formData.get("path") as string) || `${Date.now()}`;

    if (!file) {
      return NextResponse.json({ data: null, error: { message: "No file provided" } }, { status: 400 });
    }

    const bytes = await file.arrayBuffer();
    const buffer = Buffer.from(bytes);

    // Sanitize values
    const cleanBucket = bucket.replace(/[^a-zA-Z0-9.\-_]/g, "");
    const cleanPath = filePath.replace(/[^a-zA-Z0-9.\-_/]/g, "");

    const absoluteUploadDir = path.join(process.cwd(), "public", "uploads", cleanBucket);
    const destFile = path.join(absoluteUploadDir, cleanPath);

    // Create directories if they do not exist
    fs.mkdirSync(path.dirname(destFile), { recursive: true });

    // Write file to disk
    fs.writeFileSync(destFile, buffer);

    const publicUrl = `/uploads/${cleanBucket}/${cleanPath}`;
    return NextResponse.json({ data: { path: cleanPath, publicUrl }, error: null });
  } catch (err: any) {
    console.error("Mock DB file upload error:", err);
    return NextResponse.json({ data: null, error: { message: err.message || "Failed to upload file" } }, { status: 500 });
  }
}
export const dynamic = "force-dynamic";
