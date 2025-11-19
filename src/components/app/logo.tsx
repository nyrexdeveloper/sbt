import { Route } from 'lucide-react';
import { cn } from '@/lib/utils';

export function Logo({ className }: { className?: string }) {
  return (
    <div
      className={cn(
        'flex items-center gap-2 text-lg font-bold text-sidebar-foreground tracking-tighter',
        className
      )}
    >
      <div className="bg-sidebar-primary text-sidebar-primary-foreground p-1.5 rounded-md">
        <Route className="h-5 w-5" />
      </div>
      <span>TransitGo</span>
    </div>
  );
}
