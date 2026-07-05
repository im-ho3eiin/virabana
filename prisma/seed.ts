import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {

  await prisma.project.createMany({
    data: [
      {
        title: "Residential Tower",
        slug: "residential-tower",
        description: "Modern residential construction project",
        coverImage: "/projects/project1.jpg",
      },
      {
        title: "Office Complex",
        slug: "office-complex",
        description: "Large scale office complex",
        coverImage: "/projects/project2.jpg",
      }
    ]
  });

}

main()
  .then(() => prisma.$disconnect())
  .catch((e) => {
    console.error(e);
    prisma.$disconnect();
  });
