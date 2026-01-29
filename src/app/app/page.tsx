// This is a placeholder for the authenticated app dashboard.
'use client';
import { useAuth } from '@/contexts/auth-provider';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ArrowUpRight } from 'lucide-react';
import Link from 'next/link';

export default function AppDashboardPage() {
    const { user } = useAuth();
    if (user.isGuest) {
        return (
            <div className="flex flex-1 items-center justify-center rounded-lg border border-dashed shadow-sm">
                <div className="flex flex-col items-center gap-1 text-center">
                    <h3 className="text-2xl font-bold tracking-tight">You need to be logged in to see this page.</h3>
                    <p className="text-sm text-muted-foreground">Please log in to access your dashboard.</p>
                </div>
            </div>
        )
    }

  return (
    <main className="flex flex-1 flex-col gap-4 p-4 md:gap-8 md:p-8">
        <div className="grid gap-4 md:grid-cols-2 md:gap-8 lg:grid-cols-4">
            <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Loyalty Value</CardTitle>
                    <span className="text-sm text-primary">Ksh</span>
                </CardHeader>
                <CardContent>
                    <div className="text-2xl font-bold">{user.loyalty.loyaltyValue.toLocaleString()}</div>
                    <p className="text-xs text-muted-foreground">Available to redeem</p>
                </CardContent>
            </Card>
            <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Lifetime Spend</CardTitle>
                    <span className="text-sm text-primary">Ksh</span>
                </CardHeader>
                <CardContent>
                    <div className="text-2xl font-bold">{user.loyalty.lifetimeSpend.toLocaleString()}</div>
                    <p className="text-xs text-muted-foreground">Total value contributed</p>
                </CardContent>
            </Card>
             <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Current Tier</CardTitle>
                </CardHeader>
                <CardContent>
                    <div className="text-2xl font-bold">{user.loyalty.tier}</div>
                    <p className="text-xs text-muted-foreground">Next unlock at Ksh {user.loyalty.nextTierSpend.toLocaleString()}</p>
                </CardContent>
            </Card>
            <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Last Visit</CardTitle>
                </CardHeader>
                <CardContent>
                    <div className="text-2xl font-bold">{user.loyalty.lastVisit}</div>
                    <p className="text-xs text-muted-foreground">We miss you!</p>
                </CardContent>
            </Card>
        </div>
         <div className="grid gap-4 md:gap-8 lg:grid-cols-2 xl:grid-cols-3">
             <Card className="xl:col-span-2">
                <CardHeader className="flex flex-row items-center">
                    <div className="grid gap-2">
                        <CardTitle>Visits</CardTitle>
                        <CardDescription>
                            A history of your recent laundry services.
                        </CardDescription>
                    </div>
                    <Button asChild size="sm" className="ml-auto gap-1">
                        <Link href="/app/visits">
                            View All
                            <ArrowUpRight className="h-4 w-4" />
                        </Link>
                    </Button>
                </CardHeader>
                 <CardContent>
                     {/* Placeholder for visits list */}
                     <div className="text-center text-muted-foreground py-12">Visit history will be shown here.</div>
                 </CardContent>
            </Card>
             <Card>
                <CardHeader>
                    <CardTitle>Preferences</CardTitle>
                    <CardDescription>
                        Set your preferred detergent, folding style, and more.
                         <Button asChild size="sm" className="mt-4 w-full">
                            <Link href="/app/profile">
                                Update Preferences
                            </Link>
                        </Button>
                    </CardDescription>
                </CardHeader>
             </Card>
        </div>
    </main>
  );
}
