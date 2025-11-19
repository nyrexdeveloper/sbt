'use client';

import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { User, Mail, Phone, MapPin, Edit } from 'lucide-react';

const avatarImage = PlaceHolderImages.find(img => img.id === 'user-avatar');

export default function ProfilePage() {
  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold tracking-tight">My Profile</h1>
      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
            <div className="flex items-center gap-4">
                <Avatar className="h-20 w-20">
                    {avatarImage && <AvatarImage src={avatarImage.imageUrl} alt="User avatar" />}
                    <AvatarFallback>
                    <User className="h-10 w-10" />
                    </AvatarFallback>
                </Avatar>
                <div>
                    <CardTitle className="text-2xl">Alex Ryder</CardTitle>
                    <CardDescription>alex.ryder@example.com</CardDescription>
                </div>
            </div>
            <Button variant="outline" size="sm">
                <Edit className="mr-2 h-4 w-4" />
                Edit Profile
            </Button>
        </CardHeader>
        <CardContent>
            <Separator />
            <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-6 text-sm">
                <div className="space-y-4">
                    <div className="flex items-center gap-3">
                        <Mail className="h-5 w-5 text-muted-foreground" />
                        <div className="flex flex-col">
                            <span className="text-muted-foreground">Email</span>
                            <span className="font-medium">alex.ryder@example.com</span>
                        </div>
                    </div>
                    <div className="flex items-center gap-3">
                        <Phone className="h-5 w-5 text-muted-foreground" />
                         <div className="flex flex-col">
                            <span className="text-muted-foreground">Phone</span>
                            <span className="font-medium">+1 (555) 123-4567</span>
                        </div>
                    </div>
                </div>
                 <div className="space-y-4">
                    <div className="flex items-center gap-3">
                        <MapPin className="h-5 w-5 text-muted-foreground" />
                        <div className="flex flex-col">
                            <span className="text-muted-foreground">Location</span>
                            <span className="font-medium">New York, USA</span>
                        </div>
                    </div>
                 </div>
            </div>
        </CardContent>
      </Card>
    </div>
  );
}
