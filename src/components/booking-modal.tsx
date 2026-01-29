'use client';

import React, { useState, useEffect } from 'react';
import { useForm, FormProvider } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { ArrowRight, CheckCircle, ChevronLeft, Calendar as CalendarIcon, Clock, MapPin, X, Loader2 } from 'lucide-react';

import { useAuth } from '@/contexts/auth-provider';
import { services } from '@/lib/data';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Checkbox } from '@/components/ui/checkbox';
import { Calendar } from '@/components/ui/calendar';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { format } from 'date-fns';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Label } from "@/components/ui/label";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { useBookingModal } from '@/hooks/use-booking-modal';
import { Drawer, DrawerContent, DrawerHeader, DrawerTitle } from '@/components/ui/drawer';
import { useMediaQuery } from '@/hooks/use-media-query';

const steps = [
  { id: 1, name: 'Select Service' },
  { id: 2, name: 'Enter Details' },
  { id: 3, name: 'Confirm Booking' },
];

const bookingSchema = z.object({
  serviceId: z.string().min(1, 'Please select a service.'),
  pickupDropoff: z.boolean().default(false),
  address: z.string().optional(),
  bookingDate: z.date({ required_error: 'A date is required.' }),
  bookingTime: z.string().min(1, 'Please select a time.'),
  loadEstimate: z.string().optional(),
  notes: z.string().optional(),
  name: z.string().optional(),
  phone: z.string().optional(),
  email: z.string().optional(),
  password: z.string().optional(),
});

type BookingFormData = z.infer<typeof bookingSchema>;

function Step1({ onNext, form }: { onNext: () => void, form: any }) {
    const { watch } = form;
    const selectedServiceId = watch('serviceId');

  return (
    <div>
      <h3 className="font-headline text-2xl mb-6">Select a Service</h3>
      <FormField
        control={form.control}
        name="serviceId"
        render={({ field }) => (
          <FormItem>
            <RadioGroup onValueChange={field.onChange} defaultValue={field.value} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 max-h-[50vh] overflow-y-auto p-1">
              {services.map((service) => (
                <FormItem key={service.id}>
                  <RadioGroupItem value={service.id} id={service.id} className="sr-only" />
                  <Label htmlFor={service.id}>
                    <Card className={cn("cursor-pointer glass-card hover:border-primary", selectedServiceId === service.id && "border-primary ring-2 ring-primary")}>
                      <CardHeader>
                        <CardTitle className="font-headline text-lg">{service.name}</CardTitle>
                        <CardDescription className="text-xs">{service.valuePromise}</CardDescription>
                      </CardHeader>
                      <CardContent>
                        <p className="text-xs text-foreground/60">Starts from <span className="font-bold text-primary">Ksh {service.startingPrice.toLocaleString()}</span></p>
                      </CardContent>
                    </Card>
                  </Label>
                </FormItem>
              ))}
            </RadioGroup>
            <FormMessage className="pt-2" />
          </FormItem>
        )}
      />
      <div className="mt-8 flex justify-end">
        <Button onClick={onNext} disabled={!selectedServiceId}>
          Next <ArrowRight className="ml-2" />
        </Button>
      </div>
    </div>
  );
}

function Step2({ onNext, onBack, form }: { onNext: () => void, onBack: () => void, form: any }) {
    const { watch } = form;
    const pickupDropoff = watch('pickupDropoff');

  return (
    <div>
      <h3 className="font-headline text-2xl mb-6">Enter Details</h3>
      <div className="space-y-4 max-h-[50vh] overflow-y-auto p-1">
        <FormField control={form.control} name="pickupDropoff" render={({ field }) => (
            <FormItem className="flex flex-row items-start space-x-3 space-y-0 rounded-md border p-4 glass-card">
                <FormControl><Checkbox checked={field.value} onCheckedChange={field.onChange} /></FormControl>
                <div className="space-y-1 leading-none">
                    <FormLabel>Request Pickup & Drop-off</FormLabel>
                    <CardDescription>Free for orders above 10kg. We'll come to you.</CardDescription>
                </div>
            </FormItem>
        )}/>
        {pickupDropoff && (
            <FormField control={form.control} name="address" render={({ field }) => (
                <FormItem>
                    <FormLabel>Pickup/Drop-off Address</FormLabel>
                    <FormControl><Input placeholder="e.g., 123 Riverside Drive, Nairobi" {...field} /></FormControl>
                    <FormMessage />
                </FormItem>
            )}/>
        )}
        <div className="grid md:grid-cols-2 gap-4">
            <FormField control={form.control} name="bookingDate" render={({ field }) => (
                <FormItem className="flex flex-col">
                    <FormLabel>Date</FormLabel>
                    <Popover><PopoverTrigger asChild>
                        <FormControl>
                            <Button variant={"outline"} className={cn("w-full pl-3 text-left font-normal", !field.value && "text-muted-foreground")}>
                                {field.value ? format(field.value, "PPP") : <span>Pick a date</span>}
                                <CalendarIcon className="ml-auto h-4 w-4 opacity-50" />
                            </Button>
                        </FormControl>
                    </PopoverTrigger>
                    <PopoverContent className="w-auto p-0" align="start">
                        <Calendar mode="single" selected={field.value} onSelect={field.onChange} initialFocus />
                    </PopoverContent></Popover>
                    <FormMessage />
                </FormItem>
            )}/>
            <FormField control={form.control} name="bookingTime" render={({ field }) => (
                <FormItem><FormLabel>Time</FormLabel>
                <Select onValueChange={field.onChange} defaultValue={field.value}>
                    <FormControl><SelectTrigger><SelectValue placeholder="Select a time slot" /></SelectTrigger></FormControl>
                    <SelectContent>
                        {['09:00 AM', '11:00 AM', '01:00 PM', '03:00 PM'].map(time => (
                            <SelectItem key={time} value={time}>{time}</SelectItem>
                        ))}
                    </SelectContent>
                </Select><FormMessage /></FormItem>
            )}/>
        </div>
        <FormField control={form.control} name="loadEstimate" render={({ field }) => (
            <FormItem>
                <FormLabel>Load Estimate (Optional)</FormLabel>
                <FormControl><Input placeholder="e.g., 5kg, 2 suits, 1 duvet" {...field} /></FormControl>
                 <CardDescription className="text-xs">Give us an idea of what you're sending. Final price will be based on actuals.</CardDescription>
                <FormMessage />
            </FormItem>
        )}/>
        <FormField control={form.control} name="notes" render={({ field }) => (
            <FormItem>
                <FormLabel>Special Instructions (Optional)</FormLabel>
                <FormControl><Textarea placeholder="e.g., Please use hypoallergenic detergent, starch on collars." {...field} /></FormControl>
                <FormMessage />
            </FormItem>
        )}/>
      </div>
      <div className="mt-8 flex justify-between">
        <Button variant="outline" onClick={onBack}><ChevronLeft className="mr-2" /> Back</Button>
        <Button onClick={onNext}>Next <ArrowRight className="ml-2" /></Button>
      </div>
    </div>
  );
}

function Step3({ onBack, form, setStep }: { onBack: () => void, form: any, setStep: (step: number) => void }) {
    const { user, login } = useAuth();
    const { getValues } = form;
    const values = getValues();
    const service = services.find(s => s.id === values.serviceId);
    
    const price = service?.startingPrice || 0;
    const pointsToEarn = Math.floor(price / 100) * 5;

    const handleConfirm = () => {
        if (user.isGuest) {
            // Here you would typically handle account creation
            console.log('Creating account and confirming booking for', values);
            login(); // For now, just log in the sample user
        }
        setStep(4);
    }
  return (
    <div>
        <h3 className="font-headline text-2xl mb-6">Confirm Your Booking</h3>
        <div className="grid md:grid-cols-2 gap-6 max-h-[50vh] overflow-y-auto p-1">
            <div className="space-y-4">
                <Card className="glass-card">
                    <CardHeader><CardTitle className="text-lg">Booking Summary</CardTitle></CardHeader>
                    <CardContent className="space-y-2 text-sm">
                        <div className="flex justify-between"><span>Service:</span><span className="font-semibold">{service?.name}</span></div>
                        <div className="flex justify-between items-center"><div className="flex items-center gap-2"><CalendarIcon className="w-4 h-4" /> Date:</div><span className="font-semibold">{values.bookingDate ? format(values.bookingDate, "PPP") : 'N/A'}</span></div>
                        <div className="flex justify-between items-center"><div className="flex items-center gap-2"><Clock className="w-4 h-4" /> Time:</div><span className="font-semibold">{values.bookingTime}</span></div>
                        {values.pickupDropoff && <div className="flex justify-between items-center"><div className="flex items-center gap-2"><MapPin className="w-4 h-4" /> Pickup:</div><span className="font-semibold truncate max-w-[60%]">{values.address}</span></div>}
                    </CardContent>
                </Card>
                <Card className="glass-card">
                    <CardHeader><CardTitle className="text-lg">Estimate</CardTitle></CardHeader>
                    <CardContent>
                        <div className="flex justify-between text-lg"><span>Starting From:</span><span className="font-bold text-primary">Ksh {price.toLocaleString()}</span></div>
                        <p className="text-xs text-muted-foreground mt-1">Final price will be confirmed upon inspection.</p>
                        {!user.isGuest && <p className="text-sm text-green-400 mt-2">You'll earn at least {pointsToEarn} loyalty value from this wash.</p>}
                    </CardContent>
                </Card>
            </div>
            {user.isGuest ? (
                <Card className="glass-card">
                    <CardHeader><CardTitle className="text-lg">Create an Account</CardTitle><CardDescription className="text-xs">Just a few details to confirm your booking and create your rewards account.</CardDescription></CardHeader>
                    <CardContent className="space-y-3">
                        <FormField control={form.control} name="name" render={({ field }) => (<FormItem><FormLabel>Full Name</FormLabel><FormControl><Input placeholder="Your Name" {...field} /></FormControl></FormItem>)}/>
                        <FormField control={form.control} name="email" render={({ field }) => (<FormItem><FormLabel>Email Address</FormLabel><FormControl><Input type="email" placeholder="you@example.com" {...field} /></FormControl></FormItem>)}/>
                        <FormField control={form.control} name="phone" render={({ field }) => (<FormItem><FormLabel>Phone Number</FormLabel><FormControl><Input placeholder="0712 345 678" {...field} /></FormControl></FormItem>)}/>
                        <FormField control={form.control} name="password" render={({ field }) => (<FormItem><FormLabel>Password</FormLabel><FormControl><Input type="password" placeholder="Create a password" {...field} /></FormControl></FormItem>)}/>
                    </CardContent>
                </Card>
            ) : (
                <Card className="glass-card flex items-center justify-center">
                    <div className="text-center p-6">
                        <CheckCircle className="w-12 h-12 text-primary mx-auto mb-4" />
                        <h3 className="font-headline text-lg">You're all set, {user.name}!</h3>
                        <p className="text-muted-foreground text-sm">Your details are pre-filled. Just hit confirm.</p>
                    </div>
                </Card>
            )}
        </div>
      <div className="mt-8 flex justify-between">
        <Button variant="outline" onClick={onBack}><ChevronLeft className="mr-2" /> Back</Button>
        <Button size="lg" onClick={handleConfirm}>Confirm Booking <ArrowRight className="ml-2" /></Button>
      </div>
    </div>
  );
}

function ConfirmationScreen({ closeModal }: { closeModal: () => void }) {
    const confirmationImage = PlaceHolderImages.find(p => p.id === 'booking-confirmation');
    return (
        <div className="text-center p-4">
            {confirmationImage && 
                <Image 
                    src={confirmationImage.imageUrl} 
                    alt={confirmationImage.description} 
                    width={200} 
                    height={150} 
                    className="mx-auto rounded-lg mb-6 object-cover" 
                    data-ai-hint={confirmationImage.imageHint}
                />
            }
            <CheckCircle className="w-16 h-16 text-primary mx-auto mb-4" />
            <h2 className="font-headline text-3xl">Booking Confirmed!</h2>
            <p className="text-muted-foreground mt-2 mb-6">Your service is scheduled. We've sent a confirmation to your email and we look forward to serving you.</p>
            <div className="flex justify-center gap-4">
                <Button onClick={closeModal} asChild><Link href="/app">Go to My Account</Link></Button>
                <Button variant="secondary" onClick={closeModal}>Close</Button>
            </div>
        </div>
    );
}

export function BookingModal() {
  const bookingModal = useBookingModal();
  const { isOpen, serviceId, step, closeModal, setStep } = bookingModal;
  const isDesktop = useMediaQuery("(min-width: 768px)");

  const form = useForm<BookingFormData>({
    resolver: zodResolver(bookingSchema),
    defaultValues: {
      pickupDropoff: false,
    },
  });

  useEffect(() => {
    if (serviceId) {
      form.setValue('serviceId', serviceId);
    }
  }, [serviceId, form]);
  
  useEffect(() => {
    if (isOpen) {
        form.reset({
            serviceId: bookingModal.serviceId || '',
            pickupDropoff: false
        });
    }
  }, [isOpen, form, bookingModal.serviceId])

  const nextStep = async () => {
    let fieldsToValidate: (keyof BookingFormData)[] = [];
    if (step === 1) fieldsToValidate = ['serviceId'];
    if (step === 2) fieldsToValidate = ['bookingDate', 'bookingTime'];

    const isValid = await form.trigger(fieldsToValidate);
    if (isValid) setStep(step + 1);
  };
  const prevStep = () => setStep(step - 1);

  const handleClose = () => {
    closeModal();
  };

  const ModalContent = () => (
    <>
      <div className="mb-8 px-6">
          <div className="flex items-center justify-center">
              {steps.map((s, i) => (
                  <React.Fragment key={s.id}>
                  <div className="flex flex-col items-center text-center">
                      <div className={cn("w-8 h-8 md:w-10 md:h-10 rounded-full flex items-center justify-center font-bold border-2",
                          step > s.id ? "bg-primary border-primary text-primary-foreground" :
                          step === s.id ? "border-primary text-primary" : "border-border text-muted-foreground"
                      )}>
                          {step > s.id ? <CheckCircle size={20} /> : s.id}
                      </div>
                      <p className={cn("mt-2 text-xs md:text-sm", step >= s.id ? "text-foreground" : "text-muted-foreground")}>{s.name}</p>
                  </div>
                  {i < steps.length - 1 && <div className={cn("flex-1 h-1 self-start mt-4 md:mt-5", step > s.id ? 'bg-primary' : 'bg-border')} />}
                  </React.Fragment>
              ))}
          </div>
      </div>
      <div className="px-6 pb-6">
        <FormProvider {...form}>
            <form onSubmit={(e) => e.preventDefault()}>
                {step === 1 && <Step1 onNext={nextStep} form={form} />}
                {step === 2 && <Step2 onNext={nextStep} onBack={prevStep} form={form} />}
                {step === 3 && <Step3 onBack={prevStep} form={form} setStep={setStep} />}
                {step === 4 && <ConfirmationScreen closeModal={handleClose}/>}
            </form>
        </FormProvider>
      </div>
    </>
  );

  if (isDesktop) {
    return (
      <Dialog open={isOpen} onOpenChange={handleClose}>
        <DialogContent className="sm:max-w-4xl p-0">
          <DialogHeader className="p-6 pb-0">
            <DialogTitle className="font-headline text-3xl">Book a Wash</DialogTitle>
             <Button
                variant="ghost"
                size="icon"
                onClick={handleClose}
                className="absolute right-4 top-4 rounded-sm opacity-70 ring-offset-background transition-opacity hover:opacity-100 focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2"
            >
                <X className="h-4 w-4" />
                <span className="sr-only">Close</span>
            </Button>
          </DialogHeader>
          <div className="mt-4">
            <ModalContent />
          </div>
        </DialogContent>
      </Dialog>
    );
  }

  return (
    <Drawer open={isOpen} onOpenChange={handleClose}>
        <DrawerContent className="h-[90vh]">
            <DrawerHeader className="text-left">
                <DrawerTitle className="font-headline text-3xl">Book a Wash</DrawerTitle>
            </DrawerHeader>
            <div className="overflow-y-auto">
                <ModalContent />
            </div>
        </DrawerContent>
    </Drawer>
  )
}
