import { cn } from '@/lib/utils';
import Link from 'next/link';

interface CategoriesProps {
  className?: string;
}

const cats = ['Pizza', 'Combos', 'Appetizers', 'Cocktails', 'Coffee', 'Beverages', 'Desserts'];

const activeIndex = 0;

export default function Categories({ className }: CategoriesProps) {
  return (
    <div className={cn('inline-flex gap-1 bg-gray-50 p-1 rounded-2xl', className)}>
      {cats.map((name, i) => (
        <Link
          key={name}
          className={cn(
            'flex items-center font-semiboldbold h-11 rounded-2xl px-5',
            activeIndex === i && 'bg-white shadow-md shadow-gray-200 text-primary'
          )}
          href=''
        >
          {name}
        </Link>
      ))}
    </div>
  );
}
