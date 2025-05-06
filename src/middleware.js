import { NextResponse } from 'next/server'
import { getCookie, setCookie, getCookies } from './shared/helper/Cookies'

const PUBLIC_ROUTES = [
  '/login',
  '/signup',
  '/forgot-password',
  '/otp-verification',
  '/reset-password',
  '/terms-and-conditions',
]

export async function middleware(request) {
  const { pathname, searchParams } = request.nextUrl
  const isPublicRoute = PUBLIC_ROUTES.includes(pathname)
  let { token, user } = await getCookies()
  let extraToken = searchParams.get('token')

  if (isPublicRoute && token) {
    return NextResponse.redirect(new URL('/', request.url))
  }
  if (!isPublicRoute) {
    if (!token) {
      return NextResponse.redirect(new URL('/login', request.url))
    }
  }

  if (pathname === '/' && extraToken) {
    await setCookie(
      'NEXT_PUBLIC_ACCESS_TOKEN',
      JSON.stringify({ token: extraToken })
    )
  }

  if (pathname === '/') {
    if (user?.role === 'admin' || user?.role === 'super_admin') {
      console.log(user?.role)
      return NextResponse.redirect(new URL('/admin/dashboard', request.url))
    } else {
      if (user?.role?.includes('organization')) {
        return NextResponse.redirect(new URL('/organization/home', request.url))
      }
      if (user?.role?.includes('transporter')) {
        return NextResponse.redirect(new URL('/transport/home', request.url))
      }
    }
  }

  if (pathname === '/profile2' && user?.role === 'super_admin') {
    return NextResponse.redirect(new URL('/admin/profile2', request.url))
  }

  return NextResponse.next()
}

export const config = {
  matcher: ['/((?!api|_next/static|_next/image|favicon.ico).*)'],
}
