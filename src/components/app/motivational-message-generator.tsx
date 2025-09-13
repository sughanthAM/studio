
'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Loader2, MessageSquareQuote } from 'lucide-react';

import { Button } from '@/components/ui/button';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { useToast } from '@/hooks/use-toast';
import { generateMotivationAction } from '@/lib/actions';

const formSchema = z.object({
  fitnessGoals: z.string().min(1, 'Please select a fitness goal.'),
  workoutHistory: z.string().min(10, 'Please describe your recent workouts.'),
  progressMetrics: z.string().min(10, 'Please describe your progress.'),
});

type MotivationFormValues = z.infer<typeof formSchema>;

export function MotivationalMessageGenerator() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [motivation, setMotivation] = useState<string | null>(null);
  const { toast } = useToast();

  const form = useForm<MotivationFormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      fitnessGoals: 'general fitness',
      workoutHistory: 'Worked out 3 times this week, focusing on full-body strength and some cardio.',
      progressMetrics: 'Feeling more energetic and my clothes fit a bit better.',
    },
  });

  const onSubmit = async (values: MotivationFormValues) => {
    setIsSubmitting(true);
    setMotivation(null);
    const result = await generateMotivationAction(values);

    if (result.error) {
      toast({
        variant: 'destructive',
        title: 'Error',
        description: result.error,
      });
    } else {
      setMotivation(result.message);
    }
    setIsSubmitting(false);
  };

  return (
    <div className="p-6 md:p-8">
      <h2 className="text-2xl font-bold text-center font-headline mb-2">Need a Boost?</h2>
      <p className="text-muted-foreground text-center mb-6">Share your progress and get a personalized motivational message from our AI coach.</p>
      
      {motivation && (
        <Alert className="mb-6 bg-accent/20 border-accent text-accent-foreground">
          <MessageSquareQuote className="h-4 w-4 text-accent" />
          <AlertTitle className="font-bold">Your Daily Motivation!</AlertTitle>
          <AlertDescription>{motivation}</AlertDescription>
        </Alert>
      )}

      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
          <FormField
            control={form.control}
            name="fitnessGoals"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Primary Fitness Goal</FormLabel>
                <Select onValueChange={field.onChange} defaultValue={field.value}>
                  <FormControl>
                    <SelectTrigger><SelectValue placeholder="Select a goal" /></SelectTrigger>
                  </FormControl>
                  <SelectContent>
                    <SelectItem value="fat loss">Fat Loss</SelectItem>
                    <SelectItem value="muscle gain">Muscle Gain</SelectItem>
                    <SelectItem value="strength">Strength</SelectItem>
                    <SelectItem value="endurance">Endurance</SelectItem>
                    <SelectItem value="general fitness">General Fitness</SelectItem>
                  </SelectContent>
                </Select>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="workoutHistory"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Recent Workout History</FormLabel>
                <FormControl>
                  <Textarea placeholder="e.g., 'Completed 3 full-body workouts and went for a 2-mile run...'" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="progressMetrics"
            render={({ field }) => (
              <FormItem>
                <FormLabel>How Are You Feeling About Your Progress?</FormLabel>
                <FormControl>
                  <Textarea placeholder="e.g., 'I feel stronger and have more energy. Lost 1 pound...'" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <div className="flex justify-center">
            <Button type="submit" disabled={isSubmitting}>
              {isSubmitting ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Generating...
                </>
              ) : (
                <>
                  <MessageSquareQuote className="mr-2 h-4 w-4" />
                  Motivate Me!
                </>
              )}
            </Button>
          </div>
        </form>
      </Form>
    </div>
  );
}
