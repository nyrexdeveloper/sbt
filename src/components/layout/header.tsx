'use client';

import Link from 'next/link';
import { Home, Car, Lightbulb, Ticket, User, LogOut, LogIn, UserPlus } from 'lucide-react';
import { usePathname, useRouter } from 'next/navigation';
import { useUser, useAuth } from '@/firebase';
import { signOut } from 'firebase/auth';

import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { Logo } from '@/components/app/logo';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Menu } from 'lucide-react';
import { Separator } from '@/components/ui/separator';
import { Skeleton } from '@/components/ui/skeleton';

const navItems = [
  { href: '/', label: 'Home', icon: Home },
  { href: '/cabs', label: 'Cab Service', icon: Car },
  { href: '/smart-routes', label: 'Smart Routes', icon: Lightbulb },
  { href: '/bookings', label: 'My Bookings', icon: Ticket },
];

const avatarImage = PlaceHolderImages.find((img) => img.id === 'user-avatar');

export function Header() {
  const pathname = usePathname();
  const router = useRouter();
  const { user, isUserLoading } = useUser();
  const auth = useAuth();

  const handleLogout = async () => {
    await signOut(auth);
    router.push('/login');
  };
  
  const isAuthPage = pathname === '/login' || pathname === '/signup';

  return (
    <header className="sticky top-0 z-40 w-full border-b bg-background">
      <div className="container flex h-16 items-center justify-between">
        <div className="flex items-center gap-6">
          <Link href="/" className="flex items-center gap-2">
            <Logo />
          </Link>
          {user && !isAuthPage && (
            <nav className="hidden items-center gap-6 md:flex">
              {navItems.map((item) => (
                <Link
                  key={item.label}
                  href={item.href}
                  className={`text-sm font-medium transition-colors hover:text-primary ${
                    pathname === item.href
                      ? 'text-foreground'
                      : 'text-muted-foreground'
                  }`}
                >
                  {item.label}
                </Link>
              ))}
            </nav>
          )}
        </div>

        <div className="flex items-center gap-4">
          <div className="hidden md:flex items-center gap-2">
             {isUserLoading ? (
              <Skeleton className="h-9 w-24 rounded-md" />
            ) : user ? (
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" className="relative h-8 w-8 rounded-full">
                    <Avatar className="h-9 w-9">
                      {avatarImage && user.photoURL && (
                        <AvatarImage src={user.photoURL} alt={user.displayName || 'User avatar'} />
                      )}
                      <AvatarFallback>
                        {user.displayName ? user.displayName.charAt(0).toUpperCase() : <User />}
                      </AvatarFallback>
                    </Avatar>
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent className="w-56" align="end" forceMount>
                  <DropdownMenuLabel className="font-normal">
                    <div className="flex flex-col space-y-1">
                      <p className="text-sm font-medium leading-none">{user.displayName}</p>
                      <p className="text-xs leading-none text-muted-foreground">
                        {user.email}
                      </p>
                    </div>
                  </DropdownMenuLabel>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem asChild>
                    <Link href="/profile">
                      <User className="mr-2 h-4 w-4" />
                      Profile
                    </Link>
                  </DropdownMenuItem>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem onClick={handleLogout}>
                    <LogOut className="mr-2 h-4 w-4" />
                    Log out
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            ) : (
              !isAuthPage && (
                <>
                  <Button asChild variant="ghost">
                    <Link href="/login">Login</Link>
                  </Button>
                  <Button asChild>
                    <Link href="/signup">Sign Up</Link>
                  </Button>
                </>
              )
            )}
          </div>
          <div className="md:hidden">
            <Sheet>
              <SheetTrigger asChild>
                <Button variant="outline" size="icon">
                  <Menu className="h-5 w-5" />
                  <span className="sr-only">Open menu</span>
                </Button>
              </SheetTrigger>
              <SheetContent side="left">
                <div className="flex flex-col gap-6">
                  <Link href="/" className="flex items-center gap-2">
                    <Logo />
                  </Link>
                  <Separator />
                  {isUserLoading ? (
                     <div className="space-y-2">
                        <Skeleton className="h-8 w-full" />
                        <Skeleton className="h-8 w-full" />
                      </div>
                  ) : user ? (
                    <>
                      <nav className="grid gap-4">
                        {navItems.map((item) => (
                          <Link
                            key={item.label}
                            href={item.href}
                            className={`-m-3 flex items-center rounded-lg p-3 text-base font-medium transition-colors hover:bg-muted ${
                              pathname === item.href
                                ? 'bg-muted text-foreground'
                                : 'text-muted-foreground'
                            }`}
                          >
                            <item.icon className="mr-3 h-5 w-5" />
                            {item.label}
                          </Link>
                        ))}
                      </nav>
                      <Separator />
                      <div className="flex flex-col gap-4">
                        <Link
                          href="/profile"
                          className={`-m-3 flex items-center rounded-lg p-3 text-base font-medium transition-colors hover:bg-muted ${
                            pathname === '/profile'
                              ? 'bg-muted text-foreground'
                              : 'text-muted-foreground'
                          }`}
                        >
                          <User className="mr-3 h-5 w-5" />
                          Profile
                        </Link>
                        <Button variant="outline" onClick={handleLogout}>
                          <LogOut className="mr-2 h-4 w-4" />
                          Log out
                        </Button>
                      </div>
                    </>
                  ) : (
                    <div className="flex flex-col gap-4">
                       <Link href="/login" className="-m-3 flex items-center rounded-lg p-3 text-base font-medium transition-colors hover:bg-muted text-muted-foreground">
                         <LogIn className="mr-3 h-5 w-5" /> Login
                       </Link>
                       <Link href="/signup" className="-m-3 flex items-center rounded-lg p-3 text-base font-medium transition-colors hover:bg-muted text-muted-foreground">
                          <UserPlus className="mr-3 h-5 w-5" /> Sign Up
                       </Link>
                    </div>
                  )}
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </header>
  );
}
