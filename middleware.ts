import { withAuth } from 'next-auth/middleware'
import { NextResponse } from 'next/server'

export default withAuth(
  function middleware(req) {
    const token = req.nextauth.token
    const path = req.nextUrl.pathname

    // If path starts with /admin (but not login), ensure role is ADMIN
    if (path.startsWith('/admin') && path !== '/admin/login') {
      if (!token || token?.role !== 'ADMIN') {
        return NextResponse.redirect(new URL('/', req.url))
      }
    }
  },
  {
    pages: {
      signIn: '/admin/login',
    }
  }
)

export const config = {
  matcher: [
    '/admin/dashboard',
    '/admin/products',
    '/admin/categories',
    '/admin/orders',
    '/admin/customers',
    '/account/orders',
    '/account/profile',
  ],
}
