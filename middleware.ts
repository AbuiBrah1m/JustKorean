// Built With Love - AbuiBrahim
import { NextRequest, NextResponse } from "next/server";
const encoder = new TextEncoder();
const toHex = (data: ArrayBuffer) => Array.from(new Uint8Array(data), b=>b.toString(16).padStart(2,"0")).join("");
async function valid(token?: string) {
  if (!token) return false;
  const [expires, signature] = token.split(".");
  if (!expires || !signature || Number(expires) < Date.now()) return false;
  const key = await crypto.subtle.importKey("raw", encoder.encode(process.env.LICENSE_SECRET ?? "sori-local-development-secret"), {name:"HMAC",hash:"SHA-256"}, false, ["sign"]);
  return toHex(await crypto.subtle.sign("HMAC", key, encoder.encode(expires))) === signature;
}
export async function middleware(request: NextRequest) {
  if (!(process.env.LICENSE_KEYS ?? "").trim()) return NextResponse.next();
  if (await valid(request.cookies.get("sori_license")?.value)) return NextResponse.next();
  const url = request.nextUrl.clone(); url.pathname="/license"; url.searchParams.set("next", request.nextUrl.pathname); return NextResponse.redirect(url);
}
export const config={matcher:["/((?!api/license|license|_next/static|_next/image|favicon.ico).*)"]};
