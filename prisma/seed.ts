import { prisma } from "../src/lib/db";

async function main() {
  await prisma.product.createMany({
    data: [
      { slug: "switch-oled", title: "Nintendo Switch OLED", description: "White, 64GB", priceCents: 149900, currency: "ILS" },
      { slug: "ps5-slim", title: "PlayStation 5 Slim", description: "1TB SSD", priceCents: 199900, currency: "ILS" }
    ],
    skipDuplicates: true
  });
  console.log("Seeded.");
}
main().finally(async () => prisma.$disconnect());
