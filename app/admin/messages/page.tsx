import { prisma } from "@/lib/prisma";

export default async function MessagesPage() {

  const messages = await prisma.contactMessage.findMany({
    orderBy: {
      createdAt: "desc",
    },
  });

  return (
    <div>

      <h1 className="text-3xl font-bold mb-8">
        Contact Messages
      </h1>

      <div className="space-y-6">

        {messages.map((msg) => (

          <div
            key={msg.id}
            className="border p-4 rounded-lg bg-white"
          >

            <p className="font-semibold">
              {msg.name}
            </p>

            <p className="text-sm text-neutral-500">
              {msg.email}
            </p>

            <p className="mt-2">
              {msg.message}
            </p>

          </div>

        ))}

      </div>

    </div>
  );
}
