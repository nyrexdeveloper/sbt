'use client';

import Link from 'next/link';
import { Home, Bus, Car, Lightbulb, Ticket, User } from 'lucide-react';
import { usePathname } from 'next/navigation';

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

const navItems = [
  { href: '/', label: 'Home', icon: Home },
  { href: '/cabs', label: 'Cab Service', icon: Car },
  { href: '/smart-routes', label: 'Smart Routes', icon: Lightbulb },
  { href: '/bookings', label: 'My Bookings', icon: Ticket },
];

const avatarImage = PlaceHolderImages.find((img) => img.id === 'user-avatar');

export function Header() {
  const pathname = usePathname();
  const isLandingPage = pathname === '/';

  return (
    <header className="sticky top-0 z-40 w-full border-b bg-background">
      <div className="container flex h-16 items-center justify-between">
        <div className="flex items-center gap-6">
          <Link href="/" className="flex items-center gap-2">
            <Logo />
          </Link>
          {!isLandingPage && (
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
          <div className="hidden md:flex">
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" className="relative h-8 w-8 rounded-full">
                  <Avatar className="h-9 w-9">
                    {avatarImage && (
                      <AvatarImage src={avatarImage.imageUrl} alt="User avatar" />
                    )}
                    <AvatarFallback>
                      <User />
                    </AvatarFallback>
                  </Avatar>
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent className="w-56" align="end" forceMount>
                <DropdownMenuLabel className="font-normal">
                  <div className="flex flex-col space-y-1">
                    <p className="text-sm font-medium leading-none">Alex Ryder</p>
                    <p className="text-xs leading-none text-muted-foreground">
                      alex.ryder@example.com
                    </p>
                  </div>
                </DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuItem asChild>
                  <Link href="/profile">Profile</Link>
                </DropdownMenuItem>
                <DropdownMenuItem>Settings</DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem>Log out</DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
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
                  {!isLandingPage && (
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
                  )}
                   <Separator />
                   <div className="flex flex-col gap-4">
                    <Link
                        href="/profile"
                        className={`-m-3 flex items-center rounded-lg p-3 text-base font-medium transition-colors hover:bg-muted ${
                          pathname === "/profile"
                            ? 'bg-muted text-foreground'
                            : 'text-muted-foreground'
                        }`}
                      >
                        <User className="mr-3 h-5 w-5" />
                        Profile
                      </Link>
                      <Button variant="outline">Log out</Button>
                   </div>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </header>
  );
}
