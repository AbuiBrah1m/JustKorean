// Built With Love - AbuiBrahim
import { createHash, createHmac, timingSafeEqual } from "node:crypto";
import { NextResponse } from "next/server";
const COOKIE = "sori_license";
const digest = (value: string) => createHash("sha256").update(value).digest();
function same(a: string, b: string) { const x=digest(a), y=digest(b); return x.length===y.length && timingSafeEqual(x,y); }
export async function POST(request: Request) {
  const { key } = await request.json() as { key?: string };
  const valid = (process.env.LICENSE_KEYS ?? "").split(",").map(v=>v.trim()).filter(Boolean);
  if (!key || !valid.some(candidate => same(candidate, key.trim()))) return NextResponse.json({ ok:false, error:"invalid" }, { status:401 });
  const expires = Date.now() + 1000*60*60*24*30;
  const secret = process.env.LICENSE_SECRET ?? "sori-local-development-secret";
  const signature = createHmac("sha256", secret).update(String(expires)).digest("hex");
  const response = NextResponse.json({ ok:true });
  response.cookies.set(COOKIE, `${expires}.${signature}`, { httpOnly:true, sameSite:"strict", secure:process.env.NODE_ENV==="production", path:"/", maxAge:60*60*24*30 });
  return response;
}
