import { cn } from '@/lib/utils';
import React, { ReactNode } from 'react';

interface ContainerProps {
  className?: string;
  children: ReactNode;
}

export default function Container({ className, children }: ContainerProps) {
  return <div className={cn('mx-auto max-w-[1280px]', className)}>{children}</div>;
}
