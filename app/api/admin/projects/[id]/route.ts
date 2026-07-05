import { prisma } from '@/lib/prisma';
import { NextResponse } from 'next/server';

export async function GET(req: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await params;

    const project = await prisma.project.findUnique({
      where: { id },
      include: {
        images: {
          orderBy: { createdAt: 'desc' },
        },
      },
    });

    if (!project) {
      return NextResponse.json({ message: 'پروژه پیدا نشد' }, { status: 404 });
    }

    return NextResponse.json(project);
  } catch (error) {
    return NextResponse.json({ message: 'خطا در دریافت پروژه' }, { status: 500 });
  }
}

export async function DELETE(req: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await params;

    await prisma.project.delete({
      where: { id },
    });

    return NextResponse.json({
      message: 'پروژه با موفقیت حذف شد',
    });
  } catch (error) {
    return NextResponse.json({ message: 'خطا در حذف پروژه' }, { status: 500 });
  }
}

export async function PUT(req: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await params;
    const body = await req.json();

    const { title, slug, location, isFeatured, excerpt, description, content, coverImage } = body;

    if (!title || !slug) {
      return NextResponse.json({ message: 'عنوان و اسلاگ الزامی هستند' }, { status: 400 });
    }

    const existing = await prisma.project.findFirst({
      where: {
        slug,
        NOT: { id },
      },
    });

    if (existing) {
      return NextResponse.json({ message: 'این اسلاگ قبلاً ثبت شده است' }, { status: 400 });
    }

    const project = await prisma.project.update({
      where: { id },
      data: {
        title,
        slug,
        location,
        isFeatured,
        excerpt: excerpt || null,
        description: description || null,
        content: content || null,
        coverImage: coverImage || null,
      },
    });

    return NextResponse.json(project);
  } catch (error) {
    return NextResponse.json({ message: 'خطا در ویرایش پروژه' }, { status: 500 });
  }
}
