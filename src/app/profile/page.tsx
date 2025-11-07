'use client';
import { User, Settings, Shield, LogOut } from 'lucide-react';
import Link from 'next/link';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';

export default function ProfilePage() {
  return (
    <div className="bg-background text-foreground min-h-screen">
      <header className="p-4 flex items-center gap-4 border-b">
        <h1 className="text-lg font-bold">Profile</h1>
      </header>
      <main className="p-4 space-y-8 pb-24">
        <div className="flex flex-col items-center space-y-4">
          <Avatar className="w-24 h-24">
            <AvatarImage src="https://i.pravatar.cc/150?u=a042581f4e29026704d" />
            <AvatarFallback>U</AvatarFallback>
          </Avatar>
          <div className="text-center">
            <h2 className="text-2xl font-bold">User Name</h2>
            <p className="text-muted-foreground">user.name@example.com</p>
          </div>
          <Button>Edit Profile</Button>
        </div>

        <div className="space-y-2">
          <Link href="#" className="flex items-center gap-4 p-3 rounded-lg hover:bg-muted">
            <Settings className="w-5 h-5 text-muted-foreground" />
            <span>Account Settings</span>
          </Link>
          <Link href="#" className="flex items-center gap-4 p-3 rounded-lg hover:bg-muted">
            <Shield className="w-5 h-5 text-muted-foreground" />
            <span>Privacy & Security</span>
          </Link>
          <Link href="#" className="flex items-center gap-4 p-3 rounded-lg hover:bg-muted text-red-500">
            <LogOut className="w-5 h-5" />
            <span>Logout</span>
          </Link>
        </div>
      </main>
    </div>
  );
}
