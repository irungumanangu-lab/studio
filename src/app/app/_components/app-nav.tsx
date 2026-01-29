'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Home, Package, Award, User, LogOut } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useAuth } from '@/contexts/auth-provider';

const navLinks = [
    { href: '/app', label: 'Dashboard', icon: Home },
    { href: '/app/visits', label: 'Visits', icon: Package },
    { href: '/app/rewards', label: 'Rewards', icon: Award },
    { href: '/app/profile', label: 'Profile', icon: User },
];

export function AppNav() {
    const pathname = usePathname();
    const { logout } = useAuth();

    return (
        <nav className="grid items-start px-2 text-sm font-medium lg:px-4">
            {navLinks.map(link => (
                <Link
                    key={link.href}
                    href={link.href}
                    className={cn(
                        'flex items-center gap-3 rounded-lg px-3 py-2 text-muted-foreground transition-all hover:text-primary',
                        pathname === link.href && 'bg-muted text-primary'
                    )}
                >
                    <link.icon className="h-4 w-4" />
                    {link.label}
                </Link>
            ))}
             <button
                onClick={() => logout()}
                className={cn(
                    'flex items-center gap-3 rounded-lg px-3 py-2 text-muted-foreground transition-all hover:text-primary mt-4'
                )}
            >
                <LogOut className="h-4 w-4" />
                Logout
            </button>
        </nav>
    )
}
