import { auth } from "../../../auth";
import { redirect } from "next/navigation";
import { prisma } from "@lib/db";

export default async function OrdersAdmin() {
  const session = await auth();
  const role = (session?.user as any)?.role ?? "USER";
  if (role !== "ADMIN") redirect("/login");

  const orders = await prisma.order.findMany({
    orderBy: { createdAt: "desc" },
    include: { items: true }
  });

  return (
    <section className="space-y-6">
      <h1 className="text-2xl font-semibold">Orders</h1>
      <div className="grid gap-3">
        {orders.map(o => (
          <div key={o.id} className="rounded-lg border p-4 space-y-2">
            <div className="flex items-center justify-between">
              <div>
                <div className="font-medium">#{o.id.slice(0,8)} · {o.status}</div>
                <div className="text-sm text-gray-600">{new Date(o.createdAt).toLocaleString()}</div>
                <div className="text-sm text-gray-600">{o.email}</div>
              </div>
              <div className="font-semibold">{(o.amountCents/100).toFixed(2)} {o.currency}</div>
            </div>
            <ul className="mt-1 pl-5 list-disc text-sm text-gray-700">
              {o.items.map(it => (
                <li key={it.id}>{it.qty}× {it.titleSnap} — {(it.priceCents/100).toFixed(2)}</li>
              ))}
            </ul>
            <div className="pt-2 text-right">
              <a className="text-sm underline" href={`/admin/orders/${o.id}`}>Details</a>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
