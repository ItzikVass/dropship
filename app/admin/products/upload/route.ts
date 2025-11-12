import { NextResponse } from "next/server";
import { auth } from "@/../auth";
import { uploadBase64Image } from "@lib/images";
import { prisma } from "@lib/db";

export async function POST(req: Request) {
  const session = await auth();
  const role = (session?.user as any)?.role ?? "USER";
  if (role !== "ADMIN") return NextResponse.json({ error: "Forbidden" }, { status: 403 });

  const { productId, dataUrl } = await req.json();
  if (!productId || !dataUrl) return NextResponse.json({ error: "Bad payload" }, { status: 400 });

  const url = await uploadBase64Image(dataUrl);
  await prisma.product.update({ where: { id: productId }, data: { imageUrl: url } });

  return NextResponse.json({ url });
}
