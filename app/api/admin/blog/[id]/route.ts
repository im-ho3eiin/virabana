import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

type RouteParams = {
  params: {
    id: string;
  };
};

export async function GET(
  request: Request,
  { params }: RouteParams
) {
  try {
    const post = await prisma.blogPost.findUnique({
      where: {
        id: params.id,
      },
      include: {
        author: {
          select: {
            id: true,
            name: true,
            email: true,
          },
        },
      },
    });

    if (!post) {
      return NextResponse.json(
        { message: "مقاله پیدا نشد" },
        { status: 404 }
      );
    }

    return NextResponse.json(post);
  } catch (error) {
    console.error("BLOG_DETAIL_GET_ERROR:", error);

    return NextResponse.json(
      { message: "خطا در دریافت مقاله" },
      { status: 500 }
    );
  }
}

export async function PUT(
  request: Request,
  { params }: RouteParams
) {
  try {
    const body = await request.json();

    const {
      title,
      slug,
      excerpt,
      content,
      image,
    } = body;

    if (!title || !slug || !content) {
      return NextResponse.json(
        { message: "عنوان، اسلاگ و محتوا الزامی هستند" },
        { status: 400 }
      );
    }

    const existingPost = await prisma.blogPost.findFirst({
      where: {
        slug,
        NOT: {
          id: params.id,
        },
      },
    });

    if (existingPost) {
      return NextResponse.json(
        { message: "این اسلاگ برای مقاله دیگری استفاده شده است" },
        { status: 400 }
      );
    }

    const post = await prisma.blogPost.update({
      where: {
        id: params.id,
      },
      data: {
        title,
        slug,
        excerpt: excerpt || null,
        content,
        image: image || null,
      },
    });

    return NextResponse.json(post);
  } catch (error) {
    console.error("BLOG_DETAIL_PUT_ERROR:", error);

    return NextResponse.json(
      { message: "خطا در ویرایش مقاله" },
      { status: 500 }
    );
  }
}

export async function DELETE(
  request: Request,
  { params }: RouteParams
) {
  try {
    await prisma.blogPost.delete({
      where: {
        id: params.id,
      },
    });

    return NextResponse.json({
      message: "مقاله با موفقیت حذف شد",
    });
  } catch (error) {
    console.error("BLOG_DETAIL_DELETE_ERROR:", error);

    return NextResponse.json(
      { message: "خطا در حذف مقاله" },
      { status: 500 }
    );
  }
}
