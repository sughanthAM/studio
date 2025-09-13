
'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Loader2, Sparkles } from 'lucide-react';

import { Button } from '@/components/ui/button';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Slider } from '@/components/ui/slider';
import { useToast } from '@/hooks/use-toast';
import { generatePlanAction } from '@/lib/actions';
import type { PersonalizedWorkoutPlanOutput } from '@/ai/flows/personalized-workout-plan';

const formSchema = z.object({
  fitnessGoals: z.string().min(1, 'Please select a fitness goal.'),
  fitnessLevel: z.string().min(1, 'Please select your fitness level.'),
  equipmentAvailable: z.string().min(1, 'Please select your available equipment.'),
  daysPerWeek: z.number().min(1).max(7),
  minutesPerSession: z.number().min(10).max(120),
});

type WorkoutFormValues = z.infer<typeof formSchema>;

interface WorkoutFormProps {
  setPlanState: React.Dispatch<React.SetStateAction<{
    plan: PersonalizedWorkoutPlanOutput | null;
    error: string | null;
  }>>;
}

export function WorkoutForm({ setPlanState }: WorkoutFormProps) {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { toast } = useToast();

  const form = useForm<WorkoutFormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      fitnessGoals: 'general fitness',
      fitnessLevel: 'beginner',
      equipmentAvailable: 'none',
      daysPerWeek: 3,
      minutesPerSession: 30,
    },
  });

  const onSubmit = async (values: WorkoutFormValues) => {
    setIsSubmitting(true);
    setPlanState({ plan: null, error: null });
    
    const result = await generatePlanAction(values);

    if (result.error) {
      toast({
        variant: 'destructive',
        title: 'Error',
        description: result.error,
      });
      setPlanState({ plan: null, error: result.error });
    } else {
      setPlanState({ plan: result.plan, error: null });
      toast({
        title: 'Success!',
        description: 'Your personalized workout plan is ready.',
      });
    }

    setIsSubmitting(false);
  };

  return (
    <div className="p-6 md:p-8">
      <h2 className="text-2xl font-bold text-center font-headline mb-2">Create Your Workout Plan</h2>
      <p className="text-muted-foreground text-center mb-6">Answer a few questions to get a plan tailored to you.</p>
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <FormField
              control={form.control}
              name="fitnessGoals"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Fitness Goal</FormLabel>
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
              name="fitnessLevel"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Fitness Level</FormLabel>
                  <Select onValueChange={field.onChange} defaultValue={field.value}>
                    <FormControl>
                      <SelectTrigger><SelectValue placeholder="Select your level" /></SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      <SelectItem value="beginner">Beginner</SelectItem>
                      <SelectItem value="intermediate">Intermediate</SelectItem>
                      <SelectItem value="advanced">Advanced</SelectItem>
                    </SelectContent>
                  </Select>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="equipmentAvailable"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Available Equipment</FormLabel>
                  <Select onValueChange={field.onChange} defaultValue={field.value}>
                    <FormControl>
                      <SelectTrigger><SelectValue placeholder="Select equipment" /></SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      <SelectItem value="none">None</SelectItem>
                      <SelectItem value="dumbbells">Dumbbells</SelectItem>
                      <SelectItem value="resistance bands">Resistance Bands</SelectItem>
                      <SelectItem value="full gym">Full Gym</SelectItem>
                    </SelectContent>
                  </Select>
                  <FormMessage />
                </FormItem>
              )}
            />
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-4">
            <FormField
              control={form.control}
              name="daysPerWeek"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Days Per Week: {field.value}</FormLabel>
                  <FormControl>
                    <Slider
                      min={1}
                      max={7}
                      step={1}
                      value={[field.value]}
                      onValueChange={(vals) => field.onChange(vals[0])}
                    />
                  </FormControl>
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="minutesPerSession"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Minutes Per Session: {field.value}</FormLabel>
                  <FormControl>
                    <Slider
                      min={10}
                      max={120}
                      step={5}
                      value={[field.value]}
                      onValueChange={(vals) => field.onChange(vals[0])}
                    />
                  </FormControl>
                </FormItem>
              )}
            />
          </div>

          <div className="flex justify-center">
            <Button type="submit" size="lg" disabled={isSubmitting}>
              {isSubmitting ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Generating Plan...
                </>
              ) : (
                <>
                  <Sparkles className="mr-2 h-4 w-4" />
                  Generate My Plan
                </>
              )}
            </Button>
          </div>
        </form>
      </Form>
    </div>
  );
}
