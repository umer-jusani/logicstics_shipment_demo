import { NextResponse } from 'next/server'
import { getCookie } from '@/shared/helper/Cookies'

// This function can be marked `async` if using `await` inside
export async function middleware(request) {
  const { pathname } = request.nextUrl
  const token = request.cookies.get(process.env.NEXT_PUBLIC_ACCESS_TOKEN)?.value

  if (pathname === '/login' && token) {
    return NextResponse.redirect(new URL('/admin/orders', request.url))
  }

  if (pathname?.includes('/admin') && !token) {
    return NextResponse.redirect(new URL('/login', request.url))
  }

  // if (pathname === '/admin') {
  //   return NextResponse.redirect(new URL('/admin/orders', request.url))
  // }

  if (pathname === '/') {
    return NextResponse.redirect(new URL('/admin/orders', request.url))
  }
}

// See "Matching Paths" below to learn more
export const config = {
  matcher: ['/admin/:path*', '/', '/login'],
}
