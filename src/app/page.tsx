'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';

import { AppHeader } from '@/components/app/app-header';
import { WorkoutForm } from '@/components/app/workout-form';
import { WorkoutPlanDisplay } from '@/components/app/workout-plan-display';
import { MotivationalMessageGenerator } from '@/components/app/motivational-message-generator';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import type { PersonalizedWorkoutPlanOutput } from '@/ai/flows/personalized-workout-plan';
import { Separator } from '@/components/ui/separator';
import { Card, CardContent } from '@/components/ui/card';

export default function Home() {
  const [planState, setPlanState] = useState<{
    plan: PersonalizedWorkoutPlanOutput | null;
    error: string | null;
  }>({ plan: null, error: null });
  
  const heroImage = PlaceHolderImages.find(img => img.id === 'hero-image');
  const [year, setYear] = useState<number | null>(null);

  useEffect(() => {
    setYear(new Date().getFullYear());
  }, []);

  return (
    <div className="flex flex-col min-h-screen">
      <AppHeader />
      <main className="flex-1">
        <section className="relative w-full h-64 md:h-80 lg:h-96">
          {heroImage && (
            <Image
              src={heroImage.imageUrl}
              alt={heroImage.description}
              fill
              className="object-cover"
              data-ai-hint={heroImage.imageHint}
              priority
            />
          )}
          <div className="absolute inset-0 bg-black/50 flex flex-col items-center justify-center text-center p-4">
            <h1 className="text-3xl md:text-5xl font-bold text-white font-headline">
              Craft Your Perfect Workout
            </h1>
            <p className="mt-2 md:mt-4 text-lg md:text-xl text-primary-foreground max-w-2xl">
              Tell us your goals. We’ll generate a personalized fitness plan, just for you.
            </p>
          </div>
        </section>

        <div className="container mx-auto px-4 py-8 md:py-12">
          <div className="grid grid-cols-1 gap-12">
            <Card className="shadow-lg">
              <CardContent className="p-6 md:p-8">
                <WorkoutForm setPlanState={setPlanState} />
              </CardContent>
            </Card>

            {(planState.plan || planState.error) && (
              <WorkoutPlanDisplay plan={planState.plan?.workoutPlan ?? null} error={planState.error} />
            )}

            <Separator className="my-8" />
            
            <Card>
              <CardContent className="p-6 md:p-8">
                 <MotivationalMessageGenerator />
              </CardContent>
            </Card>
           
          </div>
        </div>
      </main>
      <footer className="py-6 text-center text-sm text-muted-foreground">
        © {year ? year : new Date().getFullYear()} FitnessAI. All rights reserved.
      </footer>
    </div>
  );
}
