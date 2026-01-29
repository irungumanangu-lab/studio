'use client';
import { useAuth } from '@/contexts/auth-provider';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { ArrowRight, Award, Gift, BadgeCheck } from 'lucide-react';
import { offers, redeemOptions } from '@/lib/data';
import { cn } from '@/lib/utils';

function GuestView() {
  const { login } = useAuth();
  return (
    <div className="text-center max-w-3xl mx-auto">
      <h1 className="font-headline text-4xl md:text-5xl font-bold">The Tarz Elite Rewards Program</h1>
      <p className="mt-4 text-lg text-muted-foreground">
        Join our exclusive club and get rewarded for your loyalty. Earn value on every service, unlock new tiers, and access members-only perks.
      </p>
      <Card className="glass-card mt-8 p-6 text-left">
          <h3 className='font-headline text-xl mb-4'>How It Works</h3>
          <ol className="space-y-4">
              <li className="flex items-start gap-4">
                  <div className="flex-shrink-0 w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold">1</div>
                  <div>
                      <h4 className="font-semibold">Spend & Earn</h4>
                      <p className="text-muted-foreground">Earn 5 Ksh in loyalty value for every 100 Ksh spent on any of our services.</p>
                  </div>
              </li>
              <li className="flex items-start gap-4">
                  <div className="flex-shrink-0 w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold">2</div>
                  <div>
                      <h4 className="font-semibold">Unlock Tiers</h4>
                      <p className="text-muted-foreground">The more you spend, the higher your tier, unlocking better rewards and offers.</p>
                  </div>
              </li>
              <li className="flex items-start gap-4">
                  <div className="flex-shrink-0 w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold">3</div>
                  <div>
                      <h4 className="font-semibold">Redeem & Enjoy</h4>
                      <p className="text-muted-foreground">Use your loyalty value for bonus wash credit and service discounts. 1 point = 1 Ksh.</p>
                  </div>
              </li>
          </ol>
      </Card>
      <Button size="lg" className="mt-8 font-bold" onClick={login}>
        Check My Status <ArrowRight className="ml-2" />
      </Button>
    </div>
  );
}

function LoggedInView() {
  const { user } = useAuth();
  const { loyalty } = user;
  const progress = (loyalty.lifetimeSpend / loyalty.nextTierSpend) * 100;
  
  return (
    <div>
        <div className="text-center max-w-3xl mx-auto mb-12">
            <h1 className="font-headline text-4xl md:text-5xl font-bold">Your Rewards Dashboard</h1>
            <p className="mt-4 text-lg text-muted-foreground">Welcome back, {user.name}. Here's a summary of your loyalty status.</p>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 space-y-8">
                {/* Redeemable Rewards */}
                <Card className="glass-card">
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2"><Gift className="text-primary"/> Redeemable Rewards</CardTitle>
                        <CardDescription>Use your loyalty value for bonus wash credit.</CardDescription>
                    </CardHeader>
                    <CardContent className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                        {redeemOptions.map(option => (
                            <Card key={option.points} className={cn("text-center p-4 bg-card/50", loyalty.points < option.points && 'opacity-50')}>
                                <p className="font-bold text-2xl text-primary">{option.title}</p>
                                <p className="text-sm text-muted-foreground mb-4">{option.points.toLocaleString()} points</p>
                                <Button size="sm" disabled={loyalty.points < option.points}>Redeem</Button>
                            </Card>
                        ))}
                    </CardContent>
                </Card>

                {/* Offers */}
                <Card className="glass-card">
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2"><Award className="text-primary"/> Personalised Offers</CardTitle>
                        <CardDescription>Exclusive offers, just for you. Offers do not stack.</CardDescription>
                    </CardHeader>
                    <CardContent className="grid md:grid-cols-2 gap-4">
                       {offers.map(offer => (
                         <Card key={offer.id} className="p-4 bg-card/50">
                            <h4 className="font-semibold text-primary">{offer.title}</h4>
                            <p className="text-xs text-muted-foreground italic mb-2">"{offer.reason}"</p>
                            <p className="text-sm text-foreground/80 mb-4">{offer.description}</p>
                            <Button size="sm" variant="secondary">Claim Offer</Button>
                         </Card>
                       ))}
                    </CardContent>
                </Card>
            </div>
            
            <div className="space-y-8">
                {/* Loyalty Summary */}
                <Card className="glass-card text-center p-6">
                    <p className="text-sm text-muted-foreground">Loyalty Value</p>
                    <p className="font-bold text-5xl text-primary my-2">Ksh {loyalty.points.toLocaleString()}</p>
                    <p className="text-sm text-muted-foreground">Available Balance</p>

                    <div className="text-left mt-6">
                        <div className="flex justify-between items-center mb-1">
                            <p className="text-sm font-semibold flex items-center gap-1"><BadgeCheck className="w-4 h-4 text-primary"/>{loyalty.tier} Tier</p>
                            <p className="text-sm text-muted-foreground">{loyalty.nextTierSpend.toLocaleString()} Ksh to next tier</p>
                        </div>
                        <Progress value={progress} className="h-2"/>
                    </div>
                </Card>
                
                {/* Ledger Preview */}
                <Card className="glass-card">
                    <CardHeader>
                        <CardTitle>Ledger</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <Accordion type="single" collapsible>
                            <AccordionItem value="item-1">
                                <AccordionTrigger>View recent activity</AccordionTrigger>
                                <AccordionContent>
                                    <ul className="space-y-3">
                                        {loyalty.ledger.map(entry => (
                                        <li key={entry.id} className="flex justify-between items-center text-sm">
                                            <div>
                                                <p className="font-medium">{entry.description}</p>
                                                <p className="text-xs text-muted-foreground">{entry.date}</p>
                                            </div>
                                            <p className={cn('font-semibold', entry.points > 0 ? 'text-green-400' : 'text-red-400')}>
                                                {entry.points > 0 ? '+' : ''}{entry.points.toLocaleString()}
                                            </p>
                                        </li>
                                        ))}
                                    </ul>
                                </AccordionContent>
                            </AccordionItem>
                        </Accordion>
                    </CardContent>
                </Card>
            </div>
        </div>
    </div>
  );
}

export default function RewardsPage() {
    const { user } = useAuth();
    return(
        <div className="container mx-auto px-4 py-16">
            {user.isGuest ? <GuestView /> : <LoggedInView />}
        </div>
    );
}
