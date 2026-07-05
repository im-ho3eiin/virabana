import { prisma } from "@/lib/prisma";
import { NextResponse } from "next/server";
import path from "path";
import fs from "fs/promises";

async function ensureUploadDir() {
  const uploadDir = path.join(process.cwd(), "public/uploads");
  await fs.mkdir(uploadDir, { recursive: true });
  return uploadDir;
}

export async function POST(
  req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;

    const formData = await req.formData();
    const files = formData.getAll("files") as File[];
    const alt = (formData.get("alt") as string) || "";
    const kind = (formData.get("kind") as string) || "gallery";

    if (!files || files.length === 0) {
      return NextResponse.json(
        { message: "فایلی ارسال نشده" },
        { status: 400 }
      );
    }

    const uploadDir = await ensureUploadDir();

    const createdImages = [];

    for (const file of files) {
      if (!(file instanceof File)) continue;

      const bytes = await file.arrayBuffer();
      const buffer = Buffer.from(bytes);
      const fileName = `${Date.now()}-${Math.random().toString(36).slice(2)}-${file.name}`;
      const filePath = path.join(uploadDir, fileName);

      await fs.writeFile(filePath, buffer);

      const imageUrl = `/uploads/${fileName}`;

      const image = await prisma.projectImage.create({
        data: {
          imageUrl,
          alt: alt || null,
          kind,
          projectId: id,
        },
      });

      createdImages.push(image);
    }

    return NextResponse.json(createdImages, { status: 201 });
  } catch (error) {
    return NextResponse.json(
      { message: "خطا در آپلود تصویر" },
      { status: 500 }
    );
  }
}

export async function GET(
  req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const { searchParams } = new URL(req.url);
    const kind = searchParams.get("kind");

    const images = await prisma.projectImage.findMany({
      where: {
        projectId: id,
        ...(kind ? { kind } : {}),
      },
      orderBy: {
        createdAt: "desc",
      },
    });

    return NextResponse.json(images);
  } catch (error) {
    return NextResponse.json(
      { message: "خطا در دریافت تصاویر" },
      { status: 500 }
    );
  }
}

export async function DELETE(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const imageId = searchParams.get("imageId");

    if (!imageId) {
      return NextResponse.json(
        { message: "imageId لازم است" },
        { status: 400 }
      );
    }

    await prisma.projectImage.delete({
      where: { id: imageId },
    });

    return NextResponse.json({
      message: "تصویر حذف شد",
    });
  } catch (error) {
    return NextResponse.json(
      { message: "خطا در حذف تصویر" },
      { status: 500 }
    );
  }
}
