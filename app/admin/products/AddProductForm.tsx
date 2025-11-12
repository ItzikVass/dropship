"use client";

import { useState } from "react";

export default function AddProductForm() {
  const [slug, setSlug] = useState("");
  const [title, setTitle] = useState("");
  const [desc, setDesc] = useState("");
  const [price, setPrice] = useState<number | "">("");
  const [msg, setMsg] = useState<string | null>(null);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setMsg(null);
    const payload = {
      slug,
      title,
      description: desc,
      priceCents: typeof price === "number" ? Math.round(price * 100) : 0,
      currency: "ILS",
    };
    const res = await fetch("/api/products", {
      method: "POST",
      headers: {"Content-Type":"application/json"},
      body: JSON.stringify(payload),
    });
    if (!res.ok) {
      const j = await res.json().catch(()=>({error:"Error"}));
      setMsg(j.error || "Failed");
    } else {
      setMsg("Created!");
      setSlug(""); setTitle(""); setDesc(""); setPrice("");
      // refresh page data
      window.location.reload();
    }
  }

  return (
    <form className="grid md:grid-cols-5 gap-2 items-end" onSubmit={onSubmit}>
      <input className="border rounded-md p-2 md:col-span-1" placeholder="slug" value={slug} onChange={e=>setSlug(e.target.value)} />
      <input className="border rounded-md p-2 md:col-span-1" placeholder="title" value={title} onChange={e=>setTitle(e.target.value)} />
      <input className="border rounded-md p-2 md:col-span-2" placeholder="description" value={desc} onChange={e=>setDesc(e.target.value)} />
      <input className="border rounded-md p-2 md:col-span-0.5" placeholder="price (₪)" type="number" step="0.01" value={price} onChange={e=>setPrice(e.target.value === "" ? "" : Number(e.target.value))} />
      <button className="rounded-md border px-4 py-2 hover:bg-gray-50" type="submit">Add</button>
      {msg && <div className="text-sm ml-2">{msg}</div>}
    </form>
  );
}
