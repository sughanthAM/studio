
'use client';

import { Loader2, AlertTriangle } from 'lucide-react';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

interface WorkoutPlanDisplayProps {
  plan: string | null;
  error: string | null;
}

const parseAndRenderPlan = (planText: string) => {
  const parts = planText.split('⚠️ Disclaimer:');
  const mainPlan = parts[0];
  const disclaimer = parts[1] ? `⚠️ Disclaimer:${parts[1]}` : '';

  const days = mainPlan.split(/(?=Day \d+:)/g).filter(d => d.trim().length > 0);

  return (
    <>
      <Accordion type="single" collapsible className="w-full" defaultValue="item-0">
        {days.map((day, index) => {
          const lines = day.trim().split('\n');
          const title = lines.shift() || `Day ${index + 1}`;
          return (
            <AccordionItem value={`item-${index}`} key={index}>
              <AccordionTrigger className="text-xl font-bold font-headline hover:no-underline">
                {title}
              </AccordionTrigger>
              <AccordionContent>
                <div className="pl-2 border-l-2 border-primary ml-2">
                  <ul className="list-none pl-4 space-y-3">
                    {lines.map((line, lineIndex) => {
                      const lineContent = line.replace(/^- /, '');
                      const exerciseMatch = lineContent.match(/^(.*? \(.+?\)) – (.*)$/);
                      if (exerciseMatch) {
                        return (
                          <li key={lineIndex} className="text-base">
                            <strong className="text-primary-foreground bg-primary/80 px-2 py-1 rounded-md">{exerciseMatch[1]}</strong>
                            <p className="mt-1 pl-1 text-muted-foreground">{exerciseMatch[2]}</p>
                          </li>
                        );
                      }
                      const sectionMatch = lineContent.match(/^(Warm-up:|Cool-down:)/);
                      if (sectionMatch) {
                          return (
                              <li key={lineIndex} className="text-base pt-2">
                                <strong className="font-semibold text-foreground">{lineContent}</strong>
                              </li>
                          );
                      }
                      return <li key={lineIndex} className="text-base text-muted-foreground">{lineContent}</li>;
                    })}
                  </ul>
                </div>
              </AccordionContent>
            </AccordionItem>
          );
        })}
      </Accordion>
      {disclaimer && (
        <Alert variant="destructive" className="mt-6 bg-orange-100 border-orange-300 text-orange-800">
           <AlertTriangle className="h-4 w-4 !text-orange-800" />
          <AlertTitle className="font-bold">Disclaimer</AlertTitle>
          <AlertDescription>{disclaimer.replace('⚠️ Disclaimer:', '').trim()}</AlertDescription>
        </Alert>
      )}
    </>
  );
};

export function WorkoutPlanDisplay({ plan, error }: WorkoutPlanDisplayProps) {
  if (error) {
    return (
      <Alert variant="destructive">
        <AlertTriangle className="h-4 w-4" />
        <AlertTitle>Error Generating Plan</AlertTitle>
        <AlertDescription>{error}</AlertDescription>
      </Alert>
    );
  }

  if (plan === null) {
     return (
        <div className="flex flex-col items-center justify-center text-center p-8 border-2 border-dashed rounded-lg">
          <Loader2 className="h-8 w-8 animate-spin text-primary mb-4" />
          <p className="text-lg font-semibold">Generating your workout plan...</p>
          <p className="text-muted-foreground">The AI is crafting the perfect schedule for you.</p>
        </div>
      );
  }

  return (
    <Card className="shadow-lg">
      <CardHeader>
        <CardTitle className="text-2xl font-bold text-center font-headline">Your 7-Day Workout Plan</CardTitle>
      </CardHeader>
      <CardContent>
        {parseAndRenderPlan(plan)}
      </CardContent>
    </Card>
  );
}
