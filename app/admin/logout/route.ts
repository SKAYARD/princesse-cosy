import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import { destroySession, SESSION_COOKIE } from "@/lib/auth";
import { siteUrl } from "@/lib/stripe";

export async function GET() {
  const c = await cookies();
  await destroySession(c.get(SESSION_COOKIE)?.value);
  c.delete(SESSION_COOKIE);
  return NextResponse.redirect(`${siteUrl()}/admin/login`);
}
