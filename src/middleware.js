import { NextResponse } from 'next/server'

// This function can be marked `async` if using `await` inside
export function middleware(request) {
  const { pathname } = request.nextUrl;

  // if (pathname === '/admin') {
  //   return NextResponse.redirect(new URL('/admin/orders', request.url))
  // }

  if (pathname === "/") {
    return NextResponse.redirect(new URL('/admin/orders', request.url))
  }
}

// See "Matching Paths" below to learn more
export const config = {
  matcher: ['/admin/:path*', "/"],
}