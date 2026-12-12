import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

/**
 * Utility function to merge Tailwind CSS classes with clsx
 * Handles conditional classes and resolves conflicts
 */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/**
 * Generate responsive class names for different breakpoints
 */
export function responsive(base: string, variants: Record<string, string> = {}): string {
  const classes = [base];
  for (const [breakpoint, value] of Object.entries(variants)) {
    if (value) {
      classes.push(`${breakpoint}:${value}`);
    }
  }
  return classes.join(' ');
}

/**
 * Create component variants using clsx
 */
export function createVariants<T extends Record<string, string>>(
  base: string,
  variants: Record<keyof T, string>,
  defaults?: Partial<T>
) {
  return (props: Partial<T> & { className?: string }) => {
    const { className, ...variantProps } = props;
    const merged = { ...defaults, ...variantProps } as T;
    return cn(base, variants[merged[Object.keys(variants)[0] as keyof T]], className);
  };
}