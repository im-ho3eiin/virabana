import { NextResponse } from "next/server";
import prisma from "@/lib/prisma"; // مسیر ایمپورت ممکن است در پروژه شما متفاوت باشد

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { title, slug, authorId, createdAt, coverImage, content } = body;

    if (!title || !slug || !authorId) {
      return NextResponse.json({ message: "فیلدهای ضروری (عنوان، نامک، آیدی نویسنده) الزامی هستند." }, { status: 400 });
    }

    const newPost = await prisma.blogPost.create({
      data: {
        title,
        slug,
        authorId,
        coverImage,
        content, // ذخیره به صورت رشته JSON
        createdAt: createdAt ? new Date(createdAt) : new Date(),
      },
    });

    return NextResponse.json(newPost, { status: 201 });
  } catch (error: any) {
    if (error.code === "P2002") {
      return NextResponse.json({ message: "این نامک (Slug) قبلاً استفاده شده است." }, { status: 400 });
    }
    return NextResponse.json({ message: "خطا در سمت سرور رخ داده است.", error: error.message }, { status: 500 });
  }
}
