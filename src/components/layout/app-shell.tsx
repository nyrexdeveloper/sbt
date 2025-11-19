'use client';

import { usePathname } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import { Home, Bus, Car, Lightbulb, Ticket, User } from 'lucide-react';

import {
  SidebarProvider,
  Sidebar,
  SidebarHeader,
  SidebarContent,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarInset,
  SidebarFooter,
} from '@/components/ui/sidebar';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Logo } from '@/components/app/logo';
import { PlaceHolderImages } from '@/lib/placeholder-images';

const navItems = [
  { href: '/', label: 'Home', icon: Home },
  { href: '/bus-booking', label: 'Bus Booking', icon: Bus },
  { href: '/cabs', label: 'Cab Service', icon: Car },
  { href: '/smart-routes', label: 'Smart Routes', icon: Lightbulb },
  { href: '/bookings', label: 'My Bookings', icon: Ticket },
];

const avatarImage = PlaceHolderImages.find(img => img.id === 'user-avatar');

export function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  return (
    <SidebarProvider>
      <Sidebar>
        <SidebarHeader>
          <Logo />
        </SidebarHeader>
        <SidebarContent>
          <SidebarMenu>
            {navItems.map((item) => (
              <SidebarMenuItem key={item.label}>
                <Link href={item.href} legacyBehavior passHref>
                  <SidebarMenuButton
                    isActive={pathname === item.href}
                    tooltip={item.label}
                  >
                    <item.icon />
                    <span>{item.label}</span>
                  </SidebarMenuButton>
                </Link>
              </SidebarMenuItem>
            ))}
          </SidebarMenu>
        </SidebarContent>
        <SidebarFooter>
          <div className="flex items-center gap-3">
             <Avatar className="h-9 w-9">
                {avatarImage && <AvatarImage src={avatarImage.imageUrl} alt="User avatar" />}
                <AvatarFallback>
                  <User />
                </AvatarFallback>
              </Avatar>
            <div className="flex flex-col overflow-hidden whitespace-nowrap">
              <span className="font-medium text-sm text-sidebar-foreground truncate">
                Alex Ryder
              </span>
              <span className="text-xs text-sidebar-foreground/70 truncate">
                alex.ryder@example.com
              </span>
            </div>
          </div>
        </SidebarFooter>
      </Sidebar>
      <SidebarInset>
        <div className="p-4 sm:p-6 lg:p-8">{children}</div>
      </SidebarInset>
    </SidebarProvider>
  );
}
