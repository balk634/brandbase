import { JetBrains_Mono } from 'next/font/google';

// Only the website pages still use a mono face. It loads there and nowhere else, and goes when they are redesigned.
export const mono = JetBrains_Mono({
  subsets: ['latin'],
  weight: 'variable',
  variable: '--font-jetbrains',
  display: 'swap',
  fallback: ['ui-monospace', 'Menlo', 'Consolas', 'monospace'],
});
