import { NextResponse } from 'next/server';
import path from 'path';
import fs from 'fs/promises';

async function ensureUploadDir() {
  const uploadDir = path.join(process.cwd(), 'public/uploads');
  await fs.mkdir(uploadDir, { recursive: true });
  return uploadDir;
}

export async function POST(req: Request) {
  try {
    const formData = await req.formData();
    const file = formData.get('file') as File;

    if (!file) {
      return NextResponse.json({ message: 'فایلی ارسال نشده' }, { status: 400 });
    }

    const uploadDir = await ensureUploadDir();

    const bytes = await file.arrayBuffer();
    const buffer = Buffer.from(bytes);

    const fileName = `${Date.now()}-${Math.random().toString(36).slice(2)}-${file.name}`;
    const filePath = path.join(uploadDir, fileName);

    await fs.writeFile(filePath, buffer);

    const imageUrl = `/uploads/${fileName}`;

    return NextResponse.json({
      imageUrl,
    });
  } catch (error) {
    return NextResponse.json({ message: 'خطا در آپلود فایل' }, { status: 500 });
  }
}
