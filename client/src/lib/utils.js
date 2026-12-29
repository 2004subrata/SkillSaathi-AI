import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

/**
 * Combines Tailwind class names, resolving conflicts via tailwind-merge.
 * Standard shadcn/ui utility — used by all design-system components.
 */
export function cn(...inputs) {
  return twMerge(clsx(inputs));
}
