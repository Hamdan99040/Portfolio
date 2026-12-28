import { NextResponse, type NextRequest } from 'next/server';

// The legacy vault, uploads and API are paused until their credentials,
// storage and authentication have been rotated and revalidated.
export function proxy(request: NextRequest) {
  const path = request.nextUrl.pathname;
  if (path.startsWith('/api/')) {
    return NextResponse.json({ error: 'This service is temporarily unavailable.' }, { status: 503, headers: { 'Cache-Control': 'no-store' } });
  }
  if (path.startsWith('/uploads/')) return new NextResponse('Not found', { status: 404, headers: { 'Cache-Control': 'no-store' } });
  if (path === '/vault' || path.startsWith('/vault/')) return NextResponse.redirect(new URL('/#contact', request.url));
  return NextResponse.next();
}
export const config = { matcher: ['/api/:path*', '/uploads/:path*', '/vault/:path*'] };
