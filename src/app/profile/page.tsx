'use client';

import { useUser } from '@/firebase';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { User, Mail, Phone, MapPin, Edit, Loader2 } from 'lucide-react';
import { Skeleton } from '@/components/ui/skeleton';

export default function ProfilePage() {
  const { user, isUserLoading } = useUser();

  if (isUserLoading) {
    return (
        <div className="space-y-6">
            <h1 className="text-3xl font-bold tracking-tight">My Profile</h1>
            <Card>
                <CardHeader className="flex flex-row items-center justify-between">
                    <div className="flex items-center gap-4">
                        <Skeleton className="h-20 w-20 rounded-full" />
                        <div>
                            <Skeleton className="h-7 w-48 mb-2" />
                            <Skeleton className="h-5 w-64" />
                        </div>
                    </div>
                    <Skeleton className="h-9 w-32" />
                </CardHeader>
                <CardContent>
                    <Separator />
                    <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-6 text-sm">
                       <div className="space-y-4">
                            <Skeleton className="h-12 w-full" />
                            <Skeleton className="h-12 w-full" />
                        </div>
                        <div className="space-y-4">
                            <Skeleton className="h-12 w-full" />
                        </div>
                    </div>
                </CardContent>
            </Card>
        </div>
    );
  }

  if (!user) {
    return (
      <div className="flex flex-col items-center justify-center h-full text-center">
        <h2 className="text-2xl font-semibold">Please log in</h2>
        <p className="text-muted-foreground">You need to be logged in to view your profile.</p>
      </div>
    );
  }


  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold tracking-tight">My Profile</h1>
      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
            <div className="flex items-center gap-4">
                <Avatar className="h-20 w-20">
                    {user.photoURL && <AvatarImage src={user.photoURL} alt="User avatar" />}
                    <AvatarFallback>
                    {user.displayName ? user.displayName.charAt(0).toUpperCase() : <User className="h-10 w-10" />}
                    </AvatarFallback>
                </Avatar>
                <div>
                    <CardTitle className="text-2xl">{user.displayName || 'User'}</CardTitle>
                    <CardDescription>{user.email}</CardDescription>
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
                            <span className="font-medium">{user.email}</span>
                        </div>
                    </div>
                    {user.phoneNumber && (
                        <div className="flex items-center gap-3">
                            <Phone className="h-5 w-5 text-muted-foreground" />
                             <div className="flex flex-col">
                                <span className="text-muted-foreground">Phone</span>
                                <span className="font-medium">{user.phoneNumber}</span>
                            </div>
                        </div>
                    )}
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
