import { NextResponse, type NextRequest } from 'next/server';
import { getFirebaseAuth, type AuthConfig } from 'next-firebase-auth-edge/lib/auth';
import { cookies } from 'next/headers';

const PUBLIC_PATHS = ['/', '/login', '/signup'];

function isPublicPath(path: string) {
  return PUBLIC_PATHS.includes(path);
}

const clientConfig: AuthConfig = {
  apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY!,
  authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN!,
  projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID!,
};

const serverConfig: AuthConfig = {
  ...clientConfig,
  cookieSecret: process.env.COOKIE_SECRET_CURRENT!,
  cookieSignatureKeys: [
    process.env.COOKIE_SECRET_CURRENT!,
    process.env.COOKIE_SECRET_PREVIOUS!,
  ],
};

const auth = getFirebaseAuth(serverConfig, clientConfig);

export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // If it's a public path, let them through
  if (isPublicPath(pathname)) {
    return NextResponse.next();
  }

  // For all other paths, check for authentication
  try {
    const tokens = await auth.getTokens(cookies());
    
    // If no tokens, user is not authenticated, redirect to login
    if (!tokens) {
      return NextResponse.redirect(new URL('/login', request.url));
    }
  } catch (e: any) {
    console.error('Middleware error:', e);
    // If any error occurs during auth check, redirect to login
    return NextResponse.redirect(new URL('/login', request.url));
  }

  // If authenticated, proceed to the requested page
  return NextResponse.next();
}

export const config = {
  matcher: [
    '/((?!api|_next/static|_next/image|favicon.ico|.*\\.png$).*)',
  ],
};
