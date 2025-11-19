'use client';

import Link from 'next/link';
import { Facebook, Twitter, Instagram, Linkedin, Mail, Phone, MapPin } from 'lucide-react';
import { Logo } from '@/components/app/logo';
import { Separator } from '@/components/ui/separator';

const quickLinks = [
  { href: '/', label: 'Home' },
  { href: '/cabs', label: 'Cab Service' },
  { href: '/smart-routes', label: 'Smart Routes' },
  { href: '/bookings', label: 'My Bookings' },
];

const socialLinks = [
    { href: '#', icon: Facebook, label: 'Facebook' },
    { href: '#', icon: Twitter, label: 'Twitter' },
    { href: '#', icon: Instagram, label: 'Instagram' },
    { href: '#', icon: Linkedin, label: 'LinkedIn' },
]

export function Footer() {
  return (
    <footer className="bg-muted text-muted-foreground">
      <div className="container py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="md:col-span-1 space-y-4">
                <Logo />
                <p className="text-sm">
                    Your trusted partner for comfortable and reliable travel across India. We offer a wide range of services to meet all your transportation needs.
                </p>
            </div>

            <div className="space-y-4">
                <h4 className="font-semibold text-foreground">Quick Links</h4>
                <ul className="space-y-2">
                    {quickLinks.map(link => (
                        <li key={link.label}>
                            <Link href={link.href} className="text-sm hover:text-primary transition-colors">
                                {link.label}
                            </Link>
                        </li>
                    ))}
                </ul>
            </div>

            <div className="space-y-4">
                 <h4 className="font-semibold text-foreground">Contact Us</h4>
                 <div className="space-y-3 text-sm">
                    <div className="flex items-start gap-3">
                        <MapPin className="h-5 w-5 mt-0.5 shrink-0" />
                        <span>123 Travel Street, Tour City, India 400001</span>
                    </div>
                    <div className="flex items-center gap-3">
                        <Phone className="h-5 w-5 shrink-0" />
                        <span>+91 98765 43210</span>
                    </div>
                     <div className="flex items-center gap-3">
                        <Mail className="h-5 w-5 shrink-0" />
                        <span>contact@shreebhairavtravels.com</span>
                    </div>
                 </div>
            </div>
            
            <div className="space-y-4">
                <h4 className="font-semibold text-foreground">Follow Us</h4>
                <div className="flex space-x-4">
                    {socialLinks.map(social => (
                        <Link key={social.label} href={social.href} className="text-muted-foreground hover:text-primary transition-colors">
                           <social.icon className="h-6 w-6" />
                           <span className="sr-only">{social.label}</span>
                        </Link>
                    ))}
                </div>
            </div>
        </div>
        
        <Separator className="my-8 bg-border" />
        
        <div className="text-center text-sm">
            <p>&copy; {new Date().getFullYear()} Shree Bhairav Travels. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
