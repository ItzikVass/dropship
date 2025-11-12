"use client";

import { useState } from "react";
import { signIn } from "next-auth/react";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [err, setErr] = useState<string | null>(null);
  const router = useRouter();

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setErr(null);
    const res = await signIn("credentials", {
      email, password, redirect: false,
    });
    if (res?.error) {
      setErr("Invalid email or password");
    } else {
      router.push("/admin");
    }
  }

  return (
    <section className="max-w-md mx-auto space-y-6">
      <h1 className="text-2xl font-semibold">Sign in</h1>
      <form className="grid gap-3" onSubmit={onSubmit}>
        <input className="border rounded-md p-2" placeholder="Email" value={email} onChange={e=>setEmail(e.target.value)} />
        <input className="border rounded-md p-2" placeholder="Password" type="password" value={password} onChange={e=>setPassword(e.target.value)} />
        {err && <p className="text-red-600 text-sm">{err}</p>}
        <button className="rounded-md border px-4 py-2 hover:bg-gray-50" type="submit">Sign in</button>
      </form>
      <p className="text-sm text-gray-600">
        New here? <a href="/register" className="underline">Create an account</a>
      </p>
    </section>
  );
}
