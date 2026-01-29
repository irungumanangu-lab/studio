import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, Star, Droplets, Shirt, Phone, Mail, MapPin } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { services } from '@/lib/data';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Footer } from '@/components/footer';

function HeroSection() {
  const heroImage = PlaceHolderImages.find(p => p.id === 'hero-laundry');
  return (
    <section className="relative w-full h-[70vh] md:h-[80vh] flex items-center justify-center text-center text-white overflow-hidden">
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
  );
}

function TrustStrip() {
    return (
        <section className="bg-background w-full">
            <div className="container mx-auto px-4">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center py-8">
                    <div className="p-4">
                        <h3 className="font-semibold text-lg text-foreground">Free washes earned, not guessed</h3>
                        <p className="text-muted-foreground text-sm">Our loyalty system is transparent. Your value grows with every wash.</p>
                    </div>
                    <div className="p-4 border-x border-border">
                        <h3 className="font-semibold text-lg text-foreground">Every reward is traceable</h3>
                        <p className="text-muted-foreground text-sm">Check your full loyalty ledger anytime. See every point earned and spent.</p>
                    </div>
                    <div className="p-4">
                        <h3 className="font-semibold text-lg text-foreground">You always know where you stand</h3>
                        <p className="text-muted-foreground text-sm">No complex rules. Your loyalty value is your credit. Simple as that.</p>
                    </div>
                </div>
            </div>
        </section>
    );
}

function PricingPreview() {
    const previewServices = services.filter(s => ['steam-wash', 'wash-and-dry', 'ironing'].includes(s.id));
    return (
        <section id="services" className="w-full py-16 md:py-24 bg-card/30">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto">
            <h2 className="font-headline text-3xl md:text-4xl font-bold">A Service for Every Fabric</h2>
            <p className="mt-4 text-lg text-muted-foreground">
              From daily essentials to delicate garments, we provide expert care for all your fabrics.
            </p>
          </div>
          <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {previewServices.map((service) => (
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
                  <Button asChild variant="secondary" className="w-full">
                    <Link href={`/services#${service.id}`}>
                      View Details
                    </Link>
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
            <div className="text-center mt-12">
                <Button asChild size="lg">
                    <Link href="/services">Explore All Services</Link>
                </Button>
            </div>
        </div>
      </section>
    );
}

function ContactBlock() {
    return (
        <section className="w-full py-16 md:py-24 bg-background">
            <div className="container mx-auto px-4 text-center">
                <h2 className="font-headline text-3xl md:text-4xl font-bold">Get in Touch</h2>
                <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
                    Have questions or need a custom quote? Our team is ready to assist you.
                </p>
                <div className="mt-8 max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
                    <div className="flex flex-col items-center gap-2">
                        <Phone className="w-8 h-8 text-primary"/>
                        <h3 className="font-semibold">Call Us</h3>
                        <a href="tel:+254700123456" className="text-muted-foreground hover:text-primary">+254 700 123 456</a>
                    </div>
                    <div className="flex flex-col items-center gap-2">
                        <Mail className="w-8 h-8 text-primary"/>
                        <h3 className="font-semibold">Email Us</h3>
                        <a href="mailto:contact@tarzelite.com" className="text-muted-foreground hover:text-primary">contact@tarzelite.com</a>
                    </div>
                    <div className="flex flex-col items-center gap-2">
                        <MapPin className="w-8 h-8 text-primary"/>
                        <h3 className="font-semibold">Find Us</h3>
                        <p className="text-muted-foreground">Utawala, behind I&M Bank, Opp. APTC</p>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default function Home() {
  return (
    <div className="flex flex-col items-center">
      <HeroSection />
      <TrustStrip />
      <PricingPreview />
      <ContactBlock />
      <Footer />
    </div>
  );
}
