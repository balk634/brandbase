import localFont from 'next/font/local';

// Chubbo (Fontshare, FFL). Headlines and anything set big. Self-hosted, weight 400 only.
export const chubbo = localFont({
  src: [{ path: './fonts/chubbo-400-normal.woff2', weight: '400', style: 'normal' }],
  variable: '--font-chubbo',
  display: 'swap',
  fallback: ['Georgia', 'Times New Roman', 'serif'],
});

// Switzer (Fontshare, FFL). Everything that is read: body, buttons, labels, forms.
export const switzer = localFont({
  src: [
    { path: './fonts/switzer-400-normal.woff2', weight: '400', style: 'normal' },
    { path: './fonts/switzer-500-normal.woff2', weight: '500', style: 'normal' },
    { path: './fonts/switzer-600-normal.woff2', weight: '600', style: 'normal' },
  ],
  variable: '--font-switzer',
  display: 'swap',
  fallback: ['system-ui', 'Segoe UI', 'Helvetica', 'Arial', 'sans-serif'],
});

// The italic is used in three small places, all far down their pages, so it is fetched when one of them needs it.
export const switzerItalic = localFont({
  src: [{ path: './fonts/switzer-400-italic.woff2', weight: '400', style: 'italic' }],
  variable: '--font-switzer-italic',
  display: 'swap',
  preload: false,
  fallback: ['system-ui', 'Segoe UI', 'Helvetica', 'Arial', 'sans-serif'],
});

export const fontVars = `${chubbo.variable} ${switzer.variable} ${switzerItalic.variable}`;
