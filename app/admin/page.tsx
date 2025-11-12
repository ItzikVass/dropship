import { auth } from "../../auth";
import { redirect } from "next/navigation";

export default async function AdminHome() {
  const session = await auth();
  const role = (session?.user as any)?.role ?? "USER";
  if (!session || role !== "ADMIN") {
    redirect("/login");
  }

  return (
    <section className="space-y-4">
      <h1 className="text-2xl font-semibold">Admin</h1>
      <ul className="list-disc pl-5">
        <li><a className="underline" href="/admin/products">Products</a></li>
        <li><a className="underline" href="/admin/orders">Orders</a></li>
        <li><a className="underline" href="/admin/import">Import (CSV)</a></li>
      </ul>
    </section>
  );
}
