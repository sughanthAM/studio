
import { Bot } from 'lucide-react';

export function AppHeader() {
  return (
    <header className="bg-card border-b shadow-sm sticky top-0 z-10">
      <div className="container mx-auto px-4 h-16 flex items-center">
        <div className="flex items-center gap-2">
          <Bot className="h-7 w-7 text-primary" />
          <span className="text-xl font-bold text-foreground font-headline">
            FitnessAI
          </span>
        </div>
      </div>
    </header>
  );
}
