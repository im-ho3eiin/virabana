import { prisma } from '@/lib/prisma';
import { NextResponse } from 'next/server';

export async function POST(req: Request) {
  try {
    const body = await req.json();

    const { title, slug, location, isFeatured, excerpt, description, content, coverImage } = body;

    if (!title || !slug) {
      return NextResponse.json({ message: 'عنوان و اسلاگ الزامی هستند' }, { status: 400 });
    }

    const existing = await prisma.project.findUnique({
      where: { slug },
    });

    if (existing) {
      return NextResponse.json({ message: 'این اسلاگ قبلاً ثبت شده است' }, { status: 400 });
    }

    const project = await prisma.project.create({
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

    return NextResponse.json(project, { status: 201 });
  } catch (error) {
    return NextResponse.json({ message: 'خطا در ایجاد پروژه' }, { status: 500 });
  }
}
