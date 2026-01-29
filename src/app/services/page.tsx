'use client';
import Image from 'next/image';
import Link from 'next/link';
import { useState, useEffect } from 'react';
import { ArrowRight, ChevronDown, Download, Star, X } from 'lucide-react';

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Sheet, SheetContent, SheetHeader, SheetTitle } from '@/components/ui/sheet';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { services, reviews as allReviews } from '@/lib/data';
import type { Service, Review } from '@/lib/data';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { fetchContextualFaqs } from '@/app/actions';
import { cn } from '@/lib/utils';
import { useBookingModal } from '@/hooks/use-booking-modal';

function ServiceReviews({ serviceId, close }: { serviceId: string; close: () => void }) {
  const serviceReviews = allReviews.filter((r) => r.serviceId === serviceId);
  const avgRating =
    serviceReviews.reduce((acc, r) => acc + r.rating, 0) / serviceReviews.length || 5;

  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-6">
         <h3 className="font-headline text-2xl">Reviews</h3>
         <Button variant="ghost" size="icon" onClick={close}><X /></Button>
      </div>
      <div className="glass-card rounded-lg p-6 mb-8">
        <div className="flex items-center gap-4">
          <div className="text-4xl font-bold text-primary">{avgRating.toFixed(1)}</div>
          <div>
            <div className="flex">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  className={cn('w-5 h-5', i < Math.round(avgRating) ? 'text-primary fill-primary' : 'text-muted-foreground')}
                />
              ))}
            </div>
            <p className="text-sm text-muted-foreground">Based on {serviceReviews.length} reviews</p>
          </div>
        </div>
      </div>
      <div className="space-y-6">
        {serviceReviews.map((review) => {
           const avatar = PlaceHolderImages.find(p => p.id === review.avatarId);
           return (
            <div key={review.id} className="flex gap-4">
              <Avatar>
                {avatar && <AvatarImage src={avatar.imageUrl} alt={review.author} />}
                <AvatarFallback>{review.author.charAt(0)}</AvatarFallback>
              </Avatar>
              <div>
                <div className="flex items-center gap-2">
                  <p className="font-semibold">{review.author}</p>
                  <span className="text-xs text-muted-foreground">{review.date}</span>
                </div>
                <div className="flex mt-1">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className={cn('w-4 h-4', i < review.rating ? 'text-primary fill-primary' : 'text-muted-foreground')} />
                  ))}
                </div>
                <p className="mt-2 text-sm text-foreground/80">{review.comment}</p>
              </div>
            </div>
           )
        })}
      </div>
       <Button className="w-full mt-8">Write a Review</Button>
    </div>
  );
}

function ServiceDetail({ service, close, openReviews }: { service: Service, close: () => void, openReviews: (serviceId: string) => void }) {
  const [faqs, setFaqs] = useState<{ question: string; answer: string }[]>([]);
  const bookingModal = useBookingModal();

  useEffect(() => {
    async function getFaqs() {
      const relevantFaqs = await fetchContextualFaqs('services');
      setFaqs(relevantFaqs);
    }
    getFaqs();
  }, []);
  
  const handleBookClick = () => {
    close();
    // Delay opening modal to allow sheet to close
    setTimeout(() => {
        bookingModal.openModal(service.id);
    }, 150);
  }

  return (
    <div>
        <div className="relative h-64">
        <Image
          src={service.image.url}
          alt={service.name}
          fill
          className="object-cover"
          data-ai-hint={service.image.hint}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/80 to-transparent" />
        <Button variant="ghost" size="icon" onClick={close} className="absolute top-4 right-4 bg-background/50 hover:bg-background"><X /></Button>
      </div>
      <div className="p-6">
        <SheetHeader className="mb-6">
           {service.isSignature && <Badge className="w-fit mb-2">Signature Service</Badge>}
          <SheetTitle className="font-headline text-3xl">{service.name}</SheetTitle>
          <p className="text-lg text-muted-foreground">{service.valuePromise}</p>
        </SheetHeader>

        <div className="space-y-8">
            <div>
              <h3 className="font-semibold text-primary mb-4">Pricing</h3>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>{service.pricingUnit || 'Item'}</TableHead>
                    <TableHead className="text-right">Price</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {service.pricing.map((p) => (
                    <TableRow key={p.item}>
                      <TableCell>{p.item}</TableCell>
                      <TableCell className="text-right font-semibold">Ksh {p.price.toLocaleString()}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>

            <div>
              <h3 className="font-semibold text-primary mb-4">What's Included</h3>
              <ul className="space-y-2 list-disc list-inside text-muted-foreground">
                {service.whatsIncluded.map((item, i) => (
                  <li key={i}>{item}</li>
                ))}
              </ul>
            </div>
            
            {faqs.length > 0 && (
            <div>
                <h3 className="font-semibold text-primary mb-4">Frequently Asked Questions</h3>
                <Accordion type="single" collapsible>
                {faqs.map((faq, i) => (
                    <AccordionItem value={`item-${i}`} key={i}>
                    <AccordionTrigger>{faq.question}</AccordionTrigger>
                    <AccordionContent>{faq.answer}</AccordionContent>
                    </AccordionItem>
                ))}
                </Accordion>
            </div>
            )}

            <div>
                <Button variant="link" onClick={() => openReviews(service.id)} className="text-primary p-0">
                    View Reviews for this service <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
            </div>
        </div>

      </div>
       <div className="sticky bottom-0 bg-background/80 backdrop-blur-sm p-6 border-t">
          <Button size="lg" className="w-full font-bold" onClick={handleBookClick}>
            Book this Service
          </Button>
        </div>
    </div>
  );
}

export default function ServicesPage() {
  const [selectedService, setSelectedService] = useState<Service | null>(null);
  const [reviewsServiceId, setReviewsServiceId] = useState<string | null>(null);
  const bookingModal = useBookingModal();

  const openReviews = (serviceId: string) => {
    setSelectedService(null);
    setReviewsServiceId(serviceId);
  }

  const openDetails = (service: Service) => {
    setReviewsServiceId(null);
    setSelectedService(service);
  }
  
  return (
    <>
      <div className="container mx-auto px-4 py-16">
        <div className="text-center max-w-3xl mx-auto">
          <h1 className="font-headline text-4xl md:text-5xl font-bold">Our Services</h1>
          <p className="mt-4 text-lg text-muted-foreground">
            Expert care for your garments and household fabrics. Precision, hygiene, and consistency in every cycle.
          </p>
          <Button variant="outline" className="mt-6">
            <Download className="mr-2 h-4 w-4 text-primary" /> Download Price List (PDF)
          </Button>
        </div>

        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service) => (
            <Card
              key={service.id}
              id={service.id}
              className="glass-card overflow-hidden group hover:border-primary/50 transition-all duration-300 transform hover:-translate-y-1 flex flex-col"
            >
              <div className="relative h-48 w-full">
                <Image
                  src={service.image.url}
                  alt={service.name}
                  fill
                  className="object-cover"
                  data-ai-hint={service.image.hint}
                />
                 <div className="absolute inset-0 bg-gradient-to-t from-card via-card/50 to-transparent" />
                 {service.isSignature && <Badge className="absolute top-4 right-4">Signature</Badge>}
              </div>
              <CardContent className="p-6 flex flex-col flex-grow">
                 <h2 className="font-headline text-2xl mb-2">{service.name}</h2>
                 <p className="text-muted-foreground mb-4 flex-grow">{service.valuePromise}</p>
                 <p className="text-sm text-foreground/60 mb-6">Starts from <span className="font-bold text-lg text-primary">Ksh {service.startingPrice.toLocaleString()}</span></p>
                 <div className="flex gap-2 mt-auto">
                    <Button className="flex-1 font-bold" onClick={() => bookingModal.openModal(service.id)}>Book</Button>
                    <Button variant="secondary" onClick={() => openDetails(service)} className="flex-1">Details</Button>
                    <Button variant="ghost" onClick={() => openReviews(service.id)}>Reviews</Button>
                 </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
      
      <Sheet open={!!selectedService} onOpenChange={(open) => !open && setSelectedService(null)}>
        <SheetContent className="w-full md:w-2/3 lg:w-1/2 p-0 overflow-y-auto glass-card !border-l !border-border/80" side="right">
          {selectedService && <ServiceDetail service={selectedService} close={() => setSelectedService(null)} openReviews={openReviews} />}
        </SheetContent>
      </Sheet>

      <Sheet open={!!reviewsServiceId} onOpenChange={(open) => !open && setReviewsServiceId(null)}>
        <SheetContent className="w-full md:w-2/3 lg:w-1/2 p-0 overflow-y-auto glass-card !border-l !border-border/80" side="right">
          {reviewsServiceId && <ServiceReviews serviceId={reviewsServiceId} close={() => setReviewsServiceId(null)} />}
        </SheetContent>
      </Sheet>
    </>
  );
}
