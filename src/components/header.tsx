'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, X } from 'lucide-react';
import React, { useState } from 'react';

import { useAuth } from '@/contexts/auth-provider';
import { cn } from '@/lib/utils';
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
import { Logo } from './logo';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';
import { useBookingModal } from '@/hooks/use-booking-modal';

const navLinks = [
  { href: '/services', label: 'Services' },
  { href: '/rewards', label: 'Rewards' },
  { href: '/about', label: 'About' },
  { href: '/testimonials', label: 'Testimonials' },
];

export function Header() {
  const pathname = usePathname();
  const { user, login, logout } = useAuth();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const bookingModal = useBookingModal();

  const renderNavLinks = (isMobile = false) =>
    navLinks.map((link) => (
      <Button
        key={link.href}
        asChild
        variant="link"
        className={cn(
          'text-lg md:text-sm font-semibold transition-colors',
          pathname === link.href ? 'text-primary' : 'text-foreground/80 hover:text-foreground',
          isMobile ? 'justify-start w-full' : 'p-0'
        )}
        onClick={() => isMobile && setIsMobileMenuOpen(false)}
      >
        <Link href={link.href}>{link.label}</Link>
      </Button>
    ));

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur-sm">
      <div className="container flex h-16 items-center justify-between">
        <Link href="/" className="flex items-center gap-2">
          <Logo className="h-8 w-auto" />
        </Link>
        <nav className="hidden md:flex items-center gap-6">
          {renderNavLinks()}
        </nav>
        <div className="flex items-center gap-2">
          <div className="hidden md:block">
            {user.isGuest ? (
              <Button onClick={login}>Login / Create Account</Button>
            ) : (
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" className="relative h-10 w-10 rounded-full">
                    <Avatar className="h-10 w-10 border-2 border-primary/50">
                      <AvatarImage src={user.avatarUrl} alt={user.name} />
                      <AvatarFallback>{user.name.charAt(0)}</AvatarFallback>
                    </Avatar>
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent className="w-56" align="end" forceMount>
                  <DropdownMenuLabel className="font-normal">
                    <div className="flex flex-col space-y-1">
                      <p className="text-sm font-medium leading-none">{user.name}</p>
                      <p className="text-xs leading-none text-muted-foreground">{user.email}</p>
                    </div>
                  </DropdownMenuLabel>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem asChild><Link href="/app">Dashboard</Link></DropdownMenuItem>
                  <DropdownMenuItem asChild><Link href="/app/profile">Profile</Link></DropdownMenuItem>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem onClick={logout}>Log out</DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            )}
          </div>
          <Button onClick={() => bookingModal.openModal()} className="hidden md:inline-flex">Book a Wash</Button>
          <Sheet open={isMobileMenuOpen} onOpenChange={setIsMobileMenuOpen}>
            <SheetTrigger asChild className="md:hidden">
              <Button variant="ghost" size="icon">
                <Menu className="h-6 w-6" />
                <span className="sr-only">Open menu</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="left" className="w-full sm:w-3/4 bg-background/95 backdrop-blur-sm">
                <div className="flex justify-between items-center mb-8">
                     <Link href="/" onClick={() => setIsMobileMenuOpen(false)}>
                        <Logo className="h-8 w-auto" />
                     </Link>
                     <Button variant="ghost" size="icon" onClick={() => setIsMobileMenuOpen(false)}>
                        <X className="h-6 w-6"/>
                     </Button>
                </div>
              <nav className="flex flex-col gap-4">
                {renderNavLinks(true)}
              </nav>
              <div className="mt-8 pt-8 border-t">
              {user.isGuest ? (
              <Button onClick={() => { login(); setIsMobileMenuOpen(false); }} className="w-full">Login / Create Account</Button>
            ) : (
                <>
                <div className="flex items-center gap-4 mb-4">
                    <Avatar className="h-12 w-12 border-2 border-primary/50">
                      <AvatarImage src={user.avatarUrl} alt={user.name} />
                      <AvatarFallback>{user.name.charAt(0)}</AvatarFallback>
                    </Avatar>
                    <div>
                        <p className="font-semibold">{user.name}</p>
                        <p className="text-sm text-muted-foreground">{user.email}</p>
                    </div>
                </div>
                <Button onClick={() => { logout(); setIsMobileMenuOpen(false); }} variant="outline" className="w-full">Log out</Button>
                </>
            )}
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
