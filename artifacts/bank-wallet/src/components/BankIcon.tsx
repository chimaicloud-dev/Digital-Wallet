import { Landmark } from 'lucide-react';

export function BankIcon({ className = "", size = 32 }: { className?: string, size?: number }) {
  return (
    <div className={`bg-primary text-primary-foreground rounded-2xl inline-flex items-center justify-center shadow-sm ${className}`}>
      <Landmark size={size} strokeWidth={2} />
    </div>
  );
}
