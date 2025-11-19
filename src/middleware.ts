import { NextResponse, type NextRequest } from 'next/server';
import { getFirebaseAuth } from 'next-firebase-auth-edge/lib/auth';
import { serverConfig, clientConfig } from 'next-firebase-auth-edge/lib/config';

const PUBLIC_PATHS = ['/', '/login', '/signup'];

function isPublicPath(path: string) {
  return PUBLIC_PATHS.includes(path);
}

export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // Allow public paths
  if (isPublicPath(pathname)) {
    return NextResponse.next();
  }

  // The code below is an example of how to protect all routes under a path
  // an use the `auth` object to get the session and validate the user.
  // See: https://github.com/awinogrodzki/next-firebase-auth-edge
  if (pathname.startsWith('/')) {
    try {
      const { auth } = getFirebaseAuth(
        {
          ...serverConfig,
          // The last piece of the key is the version, so we can have multiple keys and rotate them
          cookieSecret: process.env.COOKIE_SECRET_CURRENT!,
          cookieSignatureKeys: [
            process.env.COOKIE_SECRET_CURRENT!,
            process.env.COOKIE_SECRET_PREVIOUS!,
          ],
        },
        clientConfig
      );

      const isUserAuthed = !!auth;

      if (!isUserAuthed) {
         return NextResponse.redirect(new URL('/login', request.url))
      }
    } catch (e: any) {
       console.error(e)
       return NextResponse.redirect(new URL('/login', request.url))
    }
  }

  return NextResponse.next();
}

export const config = {
  // The matcher should include all paths that are protected by the middleware.
  // The paths in `PUBLIC_PATHS` are intentionally left out.
  // The `matcher` also needs to exclude api routes and static files.
  // See: https://nextjs.org/docs/app/building-your-application/routing/middleware#matcher
  matcher: [
    '/((?!api|_next/static|_next/image|favicon.ico).*)',
  ],
};
