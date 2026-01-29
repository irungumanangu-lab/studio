import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, Star, Droplets, Shirt } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { services } from '@/lib/data';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export default function Home() {
  const heroImage = PlaceHolderImages.find(p => p.id === 'hero-laundry');

  return (
    <div className="flex flex-col items-center">
      {/* Hero Section */}
      <section className="relative w-full h-[60vh] md:h-[80vh] flex items-center justify-center text-center text-white overflow-hidden">
        {heroImage && (
          <Image
            src={heroImage.imageUrl}
            alt={heroImage.description}
            fill
            className="object-cover"
            priority
            data-ai-hint={heroImage.imageHint}
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/50 to-transparent" />
        <div className="absolute inset-0 bg-black/50" />
        <div className="relative z-10 container mx-auto px-4 flex flex-col items-center">
          <Badge variant="secondary" className="mb-4 bg-primary/20 text-primary border border-primary/50">
            Premium Fabric Care. Traceable Rewards.
          </Badge>
          <h1 className="font-headline text-4xl md:text-6xl lg:text-7xl font-bold leading-tight tracking-tighter">
            Every wash builds something.
          </h1>
          <p className="mt-6 max-w-2xl text-lg md:text-xl text-foreground/80">
            Premium laundry that remembers your preferences, tracks your visits, and unlocks bonus wash value automatically.
          </p>
          <div className="mt-8 flex flex-wrap justify-center items-center gap-4">
            <Button asChild size="lg" className="font-bold">
              <Link href="/booking">
                Book a Wash <ArrowRight />
              </Link>
            </Button>
            <Button asChild size="lg" variant="secondary" className="font-bold">
              <Link href="/services">
                View Services
              </Link>
            </Button>
          </div>
           <Button asChild variant="link" className="mt-4 text-foreground/60">
              <Link href="/rewards">Check My Loyalty Status</Link>
            </Button>
        </div>
      </section>

      {/* Services Preview Section */}
      <section id="services" className="w-full py-16 md:py-24 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto">
            <h2 className="font-headline text-3xl md:text-4xl font-bold">Our Signature Services</h2>
            <p className="mt-4 text-lg text-muted-foreground">
              From daily essentials to delicate garments, we provide expert care for all your fabrics.
            </p>
          </div>
          <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.slice(0, 3).map((service) => (
              <Card key={service.id} className="glass-card overflow-hidden group hover:border-primary/50 transition-all duration-300 transform hover:-translate-y-1">
                <CardHeader>
                  <div className="flex items-center gap-4">
                     {service.id === 'steam-wash' && <Droplets className="w-8 h-8 text-primary" />}
                     {service.id === 'wash-and-dry' && <Shirt className="w-8 h-8 text-primary" />}
                     {service.id === 'ironing' && <Star className="w-8 h-8 text-primary" />}
                    <CardTitle className="font-headline text-2xl">{service.name}</CardTitle>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground mb-4">{service.valuePromise}</p>
                  <p className="text-sm text-foreground/60 mb-6">Starting from <span className="font-bold text-lg text-primary">Ksh {service.startingPrice.toLocaleString()}</span></p>
                  <Button asChild variant="link" className="p-0 text-primary">
                    <Link href={`/services#${service.id}`}>
                      Learn More <ArrowRight className="ml-2 w-4 h-4" />
                    </Link>
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Loyalty Program Teaser */}
      <section className="w-full py-16 md:py-24 bg-card/30">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-8 md:gap-16 items-center">
            <div className="max-w-md">
              <Badge variant="outline" className="text-primary border-primary/50 mb-4">Elite Rewards</Badge>
              <h2 className="font-headline text-3xl md:text-4xl font-bold">Get Rewarded for Your Loyalty</h2>
              <p className="mt-4 text-lg text-muted-foreground">
                Join our exclusive loyalty program and earn value with every wash. Redeem for bonus wash credit, service discounts, and more. The more you visit, the more you earn.
              </p>
              <Button asChild size="lg" className="mt-8 font-bold">
                <Link href="/rewards">
                  Discover Rewards <ArrowRight />
                </Link>
              </Button>
            </div>
            <div>
              <Card className="glass-card p-8">
                <div className="flex flex-col items-center text-center">
                  <p className="text-muted-foreground">Your Next Reward is Waiting</p>
                  <p className="font-bold text-6xl text-primary my-4">250 <span className="text-2xl">Ksh</span></p>
                  <p className="text-muted-foreground max-w-xs">Earn 5 Ksh in loyalty value for every 100 Ksh spent. Start your journey to exclusive perks today.</p>
                  <div className="w-full h-2 bg-muted rounded-full mt-6">
                    <div className="h-2 bg-primary rounded-full w-3/4" />
                  </div>
                </div>
              </Card>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
