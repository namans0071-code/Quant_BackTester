// frontend/src/lib/utils.ts - Standard ShadCN UI className merge helper (`cn`).
import { clsx, type ClassValue } from "clsx"; // Conditional class joiner
import { twMerge } from "tailwind-merge"; // Deduplicates conflicting Tailwind utility classes

/** Combines conditional class strings and resolves Tailwind overrides cleanly. */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs)); // Merge class list safely
}
