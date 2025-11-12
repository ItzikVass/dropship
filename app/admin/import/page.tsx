import { auth } from "../../../auth";
import { redirect } from "next/navigation";

export default async function ImportPage() {
  const session = await auth();
  const role = (session?.user as any)?.role ?? "USER";
  if (!session || role !== "ADMIN") {
    redirect("/login");
  }

  return (
    <section className="space-y-6">
      <h1 className="text-2xl font-semibold">Import Products (CSV)</h1>
      <p className="text-gray-600 text-sm">
        Expected columns: <code>sku</code>, <code>title</code>, <code>description</code>, <code>price</code>, <code>currency</code>, <code>stock</code>. Extra columns are ignored.
      </p>
      <form
        className="grid gap-3 max-w-xl"
        action="/api/suppliers/import"
        method="post"
        encType="multipart/form-data"
      >
        <div className="grid gap-1">
          <label className="text-sm font-medium">Supplier name</label>
          <input name="supplierName" className="border rounded-md p-2" placeholder="e.g., MySupplier" />
        </div>

        <div className="grid gap-1">
          <label className="text-sm font-medium">Currency (default)</label>
          <input name="currency" className="border rounded-md p-2" defaultValue="ILS" />
        </div>

        <div className="grid md:grid-cols-3 gap-3">
          <div>
            <label className="text-sm font-medium">Margin %</label>
            <input name="marginPercent" className="border rounded-md p-2 w-full" defaultValue="20" />
          </div>
          <div>
            <label className="text-sm font-medium">Min profit (cents)</label>
            <input name="minProfitCents" className="border rounded-md p-2 w-full" placeholder="optional" />
          </div>
          <div>
            <label className="text-sm font-medium">Rounding step (cents)</label>
            <input name="roundingStepCents" className="border rounded-md p-2 w-full" placeholder="100 = ₪1.00" />
          </div>
        </div>

        <div className="grid gap-1">
          <label className="text-sm font-medium">CSV file</label>
          <input name="file" type="file" accept=".csv,text/csv" className="border rounded-md p-2" required />
        </div>

        <button className="rounded-md border px-4 py-2 hover:bg-gray-50 w-max" type="submit">
          Upload & Import
        </button>
      </form>

      <div className="text-sm text-gray-600">
        After import, check <a className="underline" href="/admin/products">Admin → Products</a> and <a className="underline" href="/catalog">Catalog</a>.
      </div>
    </section>
  );
}
