import { prisma } from "@/lib/prisma";

export async function POST(req: Request) {

  const body = await req.json();

  const message = await prisma.contactMessage.create({
    data: {
      name: body.name,
      email: body.email,
      phone: body.phone,
      message: body.message,
    },
  });

  return Response.json(message);
}
