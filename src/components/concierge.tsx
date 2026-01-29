'use client';

import React, { useState, useEffect, useRef } from 'react';
import { usePathname } from 'next/navigation';
import { Bot, Loader, Send, Sparkles, X, Phone, MessageCircle } from 'lucide-react';
import { useAuth } from '@/contexts/auth-provider';
import { getConciergeAnswer } from '@/app/actions';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetHeader, SheetTitle } from '@/components/ui/sheet';
import { Input } from '@/components/ui/input';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { cn } from '@/lib/utils';
import Link from 'next/link';

type Message = {
  id: string;
  sender: 'user' | 'ai';
  text: string;
};

const suggestedActions = [
  { text: "Book a wash", href: "/booking" },
  { text: "Check my loyalty status", href: "/rewards" },
  { text: "View service prices", href: "/services" },
];

export function Concierge() {
  const [isOpen, setIsOpen] = useState(false);
  const [hasPulsed, setHasPulsed] = useState(true);
  const [messages, setMessages] = useState<Message[]>([]);
  const [inputValue, setInputValue] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const scrollAreaRef = useRef<HTMLDivElement>(null);
  const { user } = useAuth();
  const pathname = usePathname();

  const isBookingConfirmation = pathname.startsWith('/booking') && new URLSearchParams(typeof window !== 'undefined' ? window.location.search : '').get('step') === 'confirm';

  useEffect(() => {
    if (typeof window !== 'undefined' && !sessionStorage.getItem('hasPulsed')) {
      setHasPulsed(false);
      sessionStorage.setItem('hasPulsed', 'true');
    }
  }, []);

  useEffect(() => {
    if (isOpen && messages.length === 0) {
      setMessages([
        {
          id: 'initial',
          sender: 'ai',
          text: user.isGuest
            ? 'Welcome to Tarz Elite! How can I assist you today?'
            : `Welcome back, ${user.name}! How can I help you?`,
        },
      ]);
    }
  }, [isOpen, user, messages.length]);

  useEffect(() => {
    if (scrollAreaRef.current) {
      scrollAreaRef.current.scrollTo({ top: scrollAreaRef.current.scrollHeight, behavior: 'smooth' });
    }
  }, [messages]);

  const handleSubmit = async (e?: React.FormEvent, question?: string) => {
    if (e) e.preventDefault();
    const query = question || inputValue;
    if (!query.trim() || isLoading) return;

    const userMessage: Message = { id: Date.now().toString(), sender: 'user', text: query };
    setMessages((prev) => [...prev, userMessage]);
    setInputValue('');
    setIsLoading(true);

    let userContext = `The user is on the ${pathname} page.`;
    if (!user.isGuest) {
      userContext += ` They are logged in as ${user.name} with ${user.loyalty.points} loyalty points.`;
    }

    const aiResponseText = await getConciergeAnswer(query, userContext);
    const aiMessage: Message = { id: (Date.now() + 1).toString(), sender: 'ai', text: aiResponseText };
    setMessages((prev) => [...prev, aiMessage]);
    setIsLoading(false);
  };
  
  if (isBookingConfirmation) return null;

  return (
    <>
      <Button
        aria-label="Open AI Concierge"
        onClick={() => setIsOpen(true)}
        className={cn(
          'fixed bottom-6 right-6 z-40 h-16 w-16 rounded-full shadow-2xl shadow-primary/20',
          !hasPulsed && 'animate-subtle-pulse'
        )}
      >
        <Sparkles className="h-8 w-8" />
      </Button>

      <Sheet open={isOpen} onOpenChange={setIsOpen}>
        <SheetContent className="flex flex-col p-0 glass-card !border-l !border-border/80" side="right">
          <SheetHeader className="p-6 pb-4">
            <SheetTitle className="flex items-center gap-3 font-headline text-2xl">
              <Sparkles className="h-6 w-6 text-primary" />
              Elite Concierge
            </SheetTitle>
             <Button
                variant="ghost"
                size="icon"
                onClick={() => setIsOpen(false)}
                className="absolute right-4 top-4 rounded-sm opacity-70 ring-offset-background transition-opacity hover:opacity-100 focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2"
            >
                <X className="h-4 w-4" />
                <span className="sr-only">Close</span>
            </Button>
          </SheetHeader>

          <ScrollArea className="flex-1 px-6" ref={scrollAreaRef as any}>
            <div className="space-y-6">
              {messages.map((message) => (
                <div key={message.id} className={cn('flex items-start gap-3', message.sender === 'user' && 'justify-end')}>
                  {message.sender === 'ai' && (
                    <Avatar className="h-8 w-8 bg-primary text-primary-foreground">
                      <AvatarFallback><Bot size={20} /></AvatarFallback>
                    </Avatar>
                  )}
                  <div
                    className={cn(
                      'max-w-[80%] rounded-lg p-3 text-sm',
                      message.sender === 'ai'
                        ? 'bg-secondary text-secondary-foreground/80'
                        : 'bg-primary text-primary-foreground'
                    )}
                  >
                    {message.text}
                  </div>
                </div>
              ))}
              {isLoading && (
                <div className="flex items-start gap-3">
                  <Avatar className="h-8 w-8 bg-primary text-primary-foreground">
                    <AvatarFallback><Bot size={20} /></AvatarFallback>
                  </Avatar>
                  <div className="max-w-[80%] rounded-lg p-3 bg-secondary">
                    <Loader className="h-5 w-5 animate-spin text-primary" />
                  </div>
                </div>
              )}
            </div>
          </ScrollArea>
            
          <div className="border-t p-4 bg-background/50">
            {messages.length <= 2 && (
              <div className="mb-3 grid grid-cols-2 gap-2">
                {suggestedActions.map(action => (
                    <Button key={action.href} variant="outline" size="sm" asChild>
                        <Link href={action.href} onClick={() => setIsOpen(false)}>{action.text}</Link>
                    </Button>
                ))}
              </div>
            )}
             <div className="mb-3 flex gap-2">
                <Button variant="outline" size="sm" asChild className="flex-1">
                    <a href="https://wa.me/254700123456" target="_blank" rel="noopener noreferrer">
                        <MessageCircle className="mr-2 h-4 w-4"/> WhatsApp
                    </a>
                </Button>
                <Button variant="outline" size="sm" asChild className="flex-1">
                    <a href="tel:+254700123456">
                        <Phone className="mr-2 h-4 w-4"/> Call Us
                    </a>
                </Button>
            </div>
            <form onSubmit={handleSubmit} className="relative">
              <Input
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                placeholder="Ask me anything..."
                className="pr-12 h-12 text-base"
                disabled={isLoading}
              />
              <Button
                type="submit"
                size="icon"
                className="absolute right-2 top-1/2 -translate-y-1/2 h-9 w-9"
                disabled={isLoading || !inputValue.trim()}
              >
                <Send className="h-5 w-5" />
              </Button>
            </form>
          </div>
        </SheetContent>
      </Sheet>
    </>
  );
}
