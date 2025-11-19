import { NextResponse, type NextRequest } from 'next/server';
import { getFirebaseAuth, type AuthConfig } from 'next-firebase-auth-edge/lib/auth';

const PUBLIC_PATHS = ['/login', '/signup'];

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

  // Let the landing page be accessible without login
  if (pathname === '/') {
    return NextResponse.next();
  }
  
  // Allow access to public paths like login and signup
  if (PUBLIC_PATHS.includes(pathname)) {
    return NextResponse.next();
  }

  // The following function will throw an error if the user is not authenticated
  try {
    await auth.protect(request, {
      // If the user is not authenticated, redirect them to the login page
      redirectTo: '/login',
    });
    // If authenticated, allow the request to proceed
    return NextResponse.next();
  } catch(e) {
     // If an error occurs during authentication, redirect to login
    return NextResponse.redirect(new URL('/login', request.url));
  }
}

export const config = {
  matcher: [
    '/((?!api|_next/static|_next/image|favicon.ico|.*\\.png$).*)',
  ],
};
