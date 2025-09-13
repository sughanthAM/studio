'use server';

/**
 * @fileOverview Personalized workout plan generation flow.
 *
 * Generates a 7-day workout plan tailored to user inputs regarding fitness goals,
 * fitness level, available equipment, training days per week, and preferred session duration.
 *
 * - personalizedWorkoutPlan - The function to generate the workout plan.
 * - PersonalizedWorkoutPlanInput - The input type for the personalizedWorkoutPlan function.
 * - PersonalizedWorkoutPlanOutput - The return type for the personalizedWorkoutPlan function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const PersonalizedWorkoutPlanInputSchema = z.object({
  fitnessGoals: z.string().describe('The user\'s fitness goals (fat loss, muscle gain, strength, endurance, general fitness).'),
  fitnessLevel: z.string().describe('The user\'s fitness level (beginner, intermediate, advanced).'),
  equipmentAvailable: z.string().describe('The equipment the user has available (none, dumbbells, resistance bands, full gym).'),
  daysPerWeek: z.number().describe('The number of days per week the user can train.'),
  minutesPerSession: z.number().describe('The preferred duration of each workout session in minutes.'),
});
export type PersonalizedWorkoutPlanInput = z.infer<typeof PersonalizedWorkoutPlanInputSchema>;

const PersonalizedWorkoutPlanOutputSchema = z.object({
  workoutPlan: z.string().describe('A structured workout plan for the week, including warm-up, main workout (with sets/reps/time), and cool-down, with exercise descriptions.'),
});
export type PersonalizedWorkoutPlanOutput = z.infer<typeof PersonalizedWorkoutPlanOutputSchema>;


export async function personalizedWorkoutPlan(input: PersonalizedWorkoutPlanInput): Promise<PersonalizedWorkoutPlanOutput> {
  return personalizedWorkoutPlanFlow(input);
}

const generateWorkoutPlanPrompt = ai.definePrompt({
  name: 'generateWorkoutPlanPrompt',
  input: {schema: PersonalizedWorkoutPlanInputSchema},
  output: {schema: PersonalizedWorkoutPlanOutputSchema},
  prompt: `You are a certified fitness coach AI.
Your task is to create a personalized 7-day workout plan for the user based on their inputs.
Always make the workouts safe, clear, and feasible.

Here are the user inputs:
Fitness Goals: {{{fitnessGoals}}}
Fitness Level: {{{fitnessLevel}}}
Equipment Available: {{{equipmentAvailable}}}
Days Per Week: {{{daysPerWeek}}}
Minutes Per Session: {{{minutesPerSession}}}

Generate a structured workout plan:
- Provide Day 1 to Day N schedule (according to days per week).
- Include warm-up, main workout (with sets/reps/time), and cool-down.
- Balance strength, cardio, mobility, and rest days based on inputs.
- For each exercise, give a short description of how to perform it safely.
- Keep the language beginner-friendly and motivating.
- Avoid suggesting anything unsafe (like extremely heavy lifting or advanced moves for beginners).

Final Output Example:
Day 1: Full Body Strength
- Warm-up: 5 min light cardio
- Squats (3x12) – Stand tall, lower hips back, keep knees behind toes.
- Push-ups (3x10) – Hands under shoulders, lower chest, keep core tight.
- ...
Cool-down: Stretch hamstrings, quads, and shoulders for 5 minutes.

Always end with:
"⚠️ Disclaimer: This is a general fitness plan. Please consult a doctor or trainer before starting a new program."
`,
});


const personalizedWorkoutPlanFlow = ai.defineFlow(
  {
    name: 'personalizedWorkoutPlanFlow',
    inputSchema: PersonalizedWorkoutPlanInputSchema,
    outputSchema: PersonalizedWorkoutPlanOutputSchema,
  },
  async input => {
    const {output} = await generateWorkoutPlanPrompt(input);
    return output!;
  }
);
