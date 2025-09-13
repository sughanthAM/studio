'use server';

/**
 * @fileOverview A motivational message AI agent.
 *
 * - generateMotivationalMessage - A function that generates motivational messages based on workout history and progress.
 * - MotivationalMessageInput - The input type for the generateMotivationalMessage function.
 * - MotivationalMessageOutput - The return type for the generateMotivationalMessage function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const MotivationalMessageInputSchema = z.object({
  workoutHistory: z
    .string()
    .describe('A summary of the user\'s workout history, including frequency, duration, and types of exercises performed.'),
  progressMetrics: z
    .string()
    .describe('Quantitative progress metrics such as weight loss, muscle gain, or endurance improvements.'),
  fitnessGoals: z
    .string()
    .describe('The user\'s fitness goals (e.g., fat loss, muscle gain, general fitness).'),
});

export type MotivationalMessageInput = z.infer<typeof MotivationalMessageInputSchema>;

const MotivationalMessageOutputSchema = z.object({
  message: z.string().describe('A motivational message tailored to the user\'s workout history and progress.'),
});

export type MotivationalMessageOutput = z.infer<typeof MotivationalMessageOutputSchema>;

export async function generateMotivationalMessage(
  input: MotivationalMessageInput
): Promise<MotivationalMessageOutput> {
  return motivationalMessageFlow(input);
}

const prompt = ai.definePrompt({
  name: 'motivationalMessagePrompt',
  input: {schema: MotivationalMessageInputSchema},
  output: {schema: MotivationalMessageOutputSchema},
  prompt: `You are a fitness coach AI specializing in providing motivational messages.

  Based on the user's workout history, progress metrics, and fitness goals, generate a motivational message to encourage them to continue their fitness journey.

  Workout History: {{{workoutHistory}}}
  Progress Metrics: {{{progressMetrics}}}
  Fitness Goals: {{{fitnessGoals}}}

  Focus on positivity and encouragement, and make the message specific to their individual progress and goals.
  Keep the message concise and impactful.
  `,
});

const motivationalMessageFlow = ai.defineFlow(
  {
    name: 'motivationalMessageFlow',
    inputSchema: MotivationalMessageInputSchema,
    outputSchema: MotivationalMessageOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
