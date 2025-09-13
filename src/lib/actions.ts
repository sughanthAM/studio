
'use server';

import { personalizedWorkoutPlan, PersonalizedWorkoutPlanInput } from '@/ai/flows/personalized-workout-plan';
import { generateMotivationalMessage, MotivationalMessageInput } from '@/ai/flows/motivational-progress-messages';

export async function generatePlanAction(values: PersonalizedWorkoutPlanInput) {
  try {
    const plan = await personalizedWorkoutPlan(values);
    if (!plan || !plan.workoutPlan) {
      return { plan: null, error: 'Failed to generate a workout plan. Please try again.' };
    }
    return { plan, error: null };
  } catch (error) {
    console.error('Error generating workout plan:', error);
    return { plan: null, error: 'An unexpected error occurred. Please try again later.' };
  }
}

export async function generateMotivationAction(values: MotivationalMessageInput) {
  try {
    const motivation = await generateMotivationalMessage(values);
    if (!motivation || !motivation.message) {
      return { message: null, error: 'Failed to generate a motivational message.' };
    }
    return { message: motivation.message, error: null };
  } catch (error) {
    console.error('Error generating motivational message:', error);
    return { message: null, error: 'An unexpected error occurred.' };
  }
}
