'use client';

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { faqs } from '@/lib/faqs';
import { Phone, Mail, MapPin } from 'lucide-react';

export default function AboutPage() {
  const aboutFaqs = faqs.filter(f => f.topic === 'about');
  const contactFaqs = faqs.filter(f => f.topic === 'contact');

  return (
    <div className="container mx-auto px-4 py-16">
      <div className="max-w-4xl mx-auto">
        {/* Brand Story */}
        <section className="text-center mb-16">
          <h1 className="font-headline text-4xl md:text-5xl font-bold">About Tarz Elite</h1>
          <p className="mt-4 text-lg text-muted-foreground">
            We believe that fabric care is an investment. Your wardrobe and home textiles are valuable assets that deserve meticulous attention, not just a wash. Tarz Elite was founded on the principle of providing a laundry service that values precision, hygiene, and transparency above all else.
          </p>
        </section>

        {/* Standards Promise */}
        <section className="mb-16 grid md:grid-cols-3 gap-8">
            <div className="text-center p-4">
                <h2 className="font-headline text-2xl mb-2">Unmatched Quality</h2>
                <p className="text-muted-foreground">We use state-of-the-art equipment and tailored cleaning processes for each fabric type, ensuring your garments are returned in impeccable condition.</p>
            </div>
             <div className="text-center p-4">
                <h2 className="font-headline text-2xl mb-2">Uncompromising Hygiene</h2>
                <p className="text-muted-foreground">Our sanitization protocols, including high-temperature steam cleaning, guarantee that your items are not just clean, but hygienically so.</p>
            </div>
             <div className="text-center p-4">
                <h2 className="font-headline text-2xl mb-2">Full Transparency</h2>
                <p className="text-muted-foreground">From traceable loyalty rewards to clear pricing and communication, you are always in control and informed about your service.</p>
            </div>
        </section>

        {/* FAQ Section */}
        <section className="mb-16">
          <h2 className="font-headline text-3xl md:text-4xl text-center mb-8">Frequently Asked Questions</h2>
          <Accordion type="single" collapsible className="w-full">
            {faqs.filter(f => f.topic !== 'contact').map((faq, i) => (
              <AccordionItem value={`item-${i}`} key={i}>
                <AccordionTrigger>{faq.question}</AccordionTrigger>
                <AccordionContent>{faq.answer}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </section>

        {/* Contact Block */}
        <section>
          <h2 className="font-headline text-3xl md:text-4xl text-center mb-8">Contact Us</h2>
           <div className="mt-8 max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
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
        </section>
      </div>
    </div>
  );
}
