import localFont from 'next/font/local';
import { JetBrains_Mono } from 'next/font/google';

// Display: Chubbo (Fontshare, FFL). Headlines and anything set big. Self-hosted.
export const chubbo = localFont({
  src: [
    { path: './fonts/chubbo-400-normal.woff2', weight: '400', style: 'normal' },
    { path: './fonts/chubbo-500-normal.woff2', weight: '500', style: 'normal' },
    { path: './fonts/chubbo-700-normal.woff2', weight: '700', style: 'normal' },
  ],
  variable: '--font-chubbo',
  display: 'swap',
  fallback: ['Georgia', 'Times New Roman', 'serif'],
});

// Spoken: Switzer (Fontshare, FFL). Body, UI, and customer speech in italic.
export const switzer = localFont({
  src: [
    { path: './fonts/switzer-400-normal.woff2', weight: '400', style: 'normal' },
    { path: './fonts/switzer-400-italic.woff2', weight: '400', style: 'italic' },
    { path: './fonts/switzer-500-normal.woff2', weight: '500', style: 'normal' },
    { path: './fonts/switzer-500-italic.woff2', weight: '500', style: 'italic' },
    { path: './fonts/switzer-600-normal.woff2', weight: '600', style: 'normal' },
    { path: './fonts/switzer-600-italic.woff2', weight: '600', style: 'italic' },
  ],
  variable: '--font-switzer',
  display: 'swap',
  fallback: ['system-ui', 'Segoe UI', 'Helvetica', 'Arial', 'sans-serif'],
});

// Recorded: JetBrains Mono (Google, OFL). Records, tokens, signage, data.
export const jetbrains = JetBrains_Mono({
  subsets: ['latin', 'latin-ext'],
  weight: 'variable',
  variable: '--font-jetbrains',
  display: 'swap',
  fallback: ['ui-monospace', 'Menlo', 'Consolas', 'monospace'],
});

export const fontVars = `${chubbo.variable} ${switzer.variable} ${jetbrains.variable}`;
