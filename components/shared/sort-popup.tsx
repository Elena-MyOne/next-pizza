import { cn } from '@/lib/utils';
import { ArrowUpDown } from 'lucide-react';

interface SortPopupProps {
  className?: string;
}

export default function SortPopup({ className }: SortPopupProps) {
  return (
    <div
      className={cn(
        'inline-flex items-center gap-2 bg-gray-50 px-5 h-[52px] rounded-2xl cursor-pointer',
        className
      )}
    >
      <ArrowUpDown size={16} />
      <span>Sort:</span> <span className='text-primary'>popular</span>
    </div>
  );
}
