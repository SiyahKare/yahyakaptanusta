import { NextRequest, NextResponse } from "next/server";
import { yetkili } from "./lib/auth";

export function proxy(req: NextRequest) {
  if (yetkili(req.headers.get("authorization"))) return NextResponse.next();
  return new NextResponse("Giriş gerekli", {
    status: 401, headers: { "WWW-Authenticate": 'Basic realm="CRM", charset="UTF-8"' },
  });
}
export const config = { matcher: ["/admin/:path*"] };
