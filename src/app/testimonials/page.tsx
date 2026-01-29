'use client';

import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { reviews as allReviews, services } from '@/lib/data';
import { cn } from '@/lib/utils';
import { Star } from 'lucide-react';
import React, { useState } from 'react';
import { useAuth } from '@/contexts/auth-provider';

export default function TestimonialsPage() {
  const [filter, setFilter] = useState('all');
  const { user } = useAuth();

  const filteredReviews = filter === 'all'
    ? allReviews
    : allReviews.filter(review => review.serviceId === filter);
  
  const allServiceTags = [
      {id: 'all', name: 'All Services'},
      ...services.map(s => ({id: s.id, name: s.name}))
  ];

  return (
    <div className="container mx-auto px-4 py-16">
      <div className="text-center max-w-3xl mx-auto mb-12">
        <h1 className="font-headline text-4xl md:text-5xl font-bold">What Our Clients Say</h1>
        <p className="mt-4 text-lg text-muted-foreground">
          Real feedback from clients who trust Tarz Elite with their finest garments.
        </p>
      </div>

      <div className="flex flex-wrap justify-center gap-2 mb-12">
        {allServiceTags.map(tag => (
          <Button
            key={tag.id}
            variant={filter === tag.id ? 'default' : 'secondary'}
            onClick={() => setFilter(tag.id)}
          >
            {tag.name}
          </Button>
        ))}
      </div>
        
      {!user.isGuest && (
        <div className="text-center mb-12">
            <Button size="lg">Write a Testimonial</Button>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {filteredReviews.map((review) => {
          const avatar = PlaceHolderImages.find(p => p.id === review.avatarId);
          const service = services.find(s => s.id === review.serviceId);
          return (
            <Card key={review.id} className="glass-card p-6">
              <CardContent className="p-0">
                <div className="flex items-center gap-4 mb-4">
                  <Avatar>
                    {avatar && <AvatarImage src={avatar.imageUrl} alt={review.author} />}
                    <AvatarFallback>{review.author.charAt(0)}</AvatarFallback>
                  </Avatar>
                  <div>
                    <p className="font-semibold">{review.author}</p>
                    <p className="text-sm text-muted-foreground">
                      For: <span className="text-primary">{service?.name || 'General'}</span>
                    </p>
                  </div>
                </div>
                <div className="flex mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className={cn('w-5 h-5', i < review.rating ? 'text-primary fill-primary' : 'text-muted-foreground')} />
                  ))}
                </div>
                <p className="text-foreground/80 italic">"{review.comment}"</p>
              </CardContent>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
