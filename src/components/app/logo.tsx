import { Route } from 'lucide-react';
import { cn } from '@/lib/utils';

export function Logo({ className }: { className?: string }) {
  return (
    <div
      className={cn(
        'flex items-center gap-2 text-lg font-bold text-foreground tracking-tighter',
        className
      )}
    >
      <div className="bg-primary text-primary-foreground p-1.5 rounded-md">
        <Route className="h-5 w-5" />
      </div>
      <span>Shree Bhairav Travels</span>
    </div>
  );
}
