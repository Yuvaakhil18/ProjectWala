import { NextResponse } from "next/server";

export function middleware() {
  // The dashboard currently contains sample data and has no authentication.
  if (process.env.NODE_ENV === "production") {
    return new NextResponse("Not found", { status: 404 });
  }
  return NextResponse.next();
}

export const config = { matcher: ["/admin/:path*"] };
