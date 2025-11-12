import { auth } from "../../../auth";
import { redirect } from "next/navigation";
import AddProductForm from "./AddProductForm";
import { prisma } from "@/src/lib/db";

export default async function AdminProducts() {
  const session = await auth();
  const role = (session?.user as any)?.role ?? "USER";
  if (!session || role !== "ADMIN") {
    redirect("/login");
  }

  const products = await prisma.product.findMany({ orderBy: { createdAt: "desc" } });

  return (
    <section className="space-y-6">
      <h1 className="text-2xl font-semibold">Products</h1>
      <AddProductForm />
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {products.map(p => (
          <div key={p.id} className="border rounded-lg p-4">
            <div className="font-medium">{p.title}</div>
            <div className="text-gray-600 text-sm">{p.slug}</div>
            <div className="text-sm mt-1">{p.description}</div>
            <div className="mt-2 text-sm">
              {(p.priceCents/100).toFixed(2)} {p.currency}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
