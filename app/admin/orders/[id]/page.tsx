import { auth } from "@/auth";
import { redirect } from "next/navigation";
import { prisma } from "@lib/db";

export default async function OrderDetail({ params }: { params: { id: string }}) {
  const session = await auth();
  const role = (session?.user as any)?.role ?? "USER";
  if (role !== "ADMIN") redirect("/login");

  const o = await prisma.order.findUnique({
    where: { id: params.id },
    include: { items: true }
  });
  if (!o) return <div className="p-6">Not found</div>;

  async function setStatus(formData: FormData) {
    "use server";
    const status = String(formData.get("status"));
    await prisma.order.update({ where: { id: o.id }, data: { status } as any });
  }

  return (
    <section className="space-y-4">
      <h1 className="text-2xl font-semibold">Order #{o.id.slice(0,8)}</h1>
      <div>Email: {o.email}</div>
      <div>Total: {(o.amountCents/100).toFixed(2)} {o.currency}</div>
      <div>Status: {o.status}</div>
      <ul className="pl-5 list-disc">
        {o.items.map(i => <li key={i.id}>{i.qty}× {i.titleSnap} — {(i.priceCents/100).toFixed(2)}</li>)}
      </ul>

      <form action={setStatus} className="flex gap-2">
        <select name="status" defaultValue={o.status} className="border rounded px-2 py-1">
          <option value="PENDING">PENDING</option>
          <option value="PAID">PAID</option>
          <option value="FULFILLED">FULFILLED</option>
          <option value="REFUNDED">REFUNDED</option>
          <option value="FAILED">FAILED</option>
        </select>
        <button className="border rounded px-3 py-1" type="submit">Update</button>
      </form>
    </section>
  );
}
