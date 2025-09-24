import { NextResponse } from "next/server"
import type { NextRequest } from "next/server"
import { getToken } from "next-auth/jwt"

export async function middleware(request: NextRequest) {
  const token = await getToken({ req: request })
  const isAuth = !!token
  const isAuthPage = request.nextUrl.pathname.startsWith("/auth")
  const isPortalPage = request.nextUrl.pathname.startsWith("/portal")

  if (isAuthPage) {
    if (isAuth) {
      return NextResponse.redirect(new URL("/portal/dashboard", request.url))
    }
    return NextResponse.next()
  }

  if (isPortalPage && !isAuth) {
    let from = request.nextUrl.pathname
    if (request.nextUrl.search) {
      from += request.nextUrl.search
    }

    return NextResponse.redirect(
      new URL(`/auth/login?callbackUrl=${encodeURIComponent(from)}`, request.url)
    )
  }

  return NextResponse.next()
}

export const config = {
  matcher: ["/portal/:path*", "/auth/:path*"],
}