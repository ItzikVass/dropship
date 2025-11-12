"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function RegisterPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [err, setErr] = useState<string | null>(null);
  const [ok, setOk] = useState<string | null>(null);
  const router = useRouter();

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setErr(null); setOk(null);
    const res = await fetch("/api/register", {
      method: "POST",
      headers: {"Content-Type":"application/json"},
      body: JSON.stringify({ email, password })
    });
    if (!res.ok) {
      const j = await res.json().catch(()=>({error:"Error"}));
      setErr(j.error || "Registration failed");
    } else {
      setOk("Account created! You can sign in now.");
      setTimeout(()=>router.push("/login"), 700);
    }
  }

  return (
    <section className="max-w-md mx-auto space-y-6">
      <h1 className="text-2xl font-semibold">Create account</h1>
      <form className="grid gap-3" onSubmit={onSubmit}>
        <input className="border rounded-md p-2" placeholder="Email" value={email} onChange={e=>setEmail(e.target.value)} />
        <input className="border rounded-md p-2" placeholder="Password (min 6)" type="password" value={password} onChange={e=>setPassword(e.target.value)} />
        {err && <p className="text-red-600 text-sm">{err}</p>}
        {ok && <p className="text-green-700 text-sm">{ok}</p>}
        <button className="rounded-md border px-4 py-2 hover:bg-gray-50" type="submit">Create</button>
      </form>
    </section>
  );
}
