"use client";
import './globals.css';
import { ReactLenis } from '@studio-freight/react-lenis';
// Import the Next.js font optimizer
import { Space_Grotesk, Inter } from 'next/font/google';

// Configure the fonts
const spaceGrotesk = Space_Grotesk({ subsets: ['latin'], variable: '--font-space' });
const inter = Inter({ subsets: ['latin'], variable: '--font-inter' });

export default function RootLayout({ children }) {
  return (
    // Apply the font variables to the HTML tag
    <html lang="en" className={`${spaceGrotesk.variable} ${inter.variable}`}>
      <body>
        <ReactLenis root options={{ lerp: 0.05, smoothWheel: true }}>
          {children}
        </ReactLenis>
      </body>
    </html>
  );
}