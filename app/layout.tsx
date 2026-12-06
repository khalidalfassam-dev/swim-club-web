import type { Metadata, Viewport } from 'next';
import { Fredoka, Nunito } from 'next/font/google';
import type { ReactNode } from 'react';
import ConfirmationToast from '@/components/ConfirmationToast';
import { EnrolmentProvider } from '@/lib/store';
import './globals.css';

const fredoka = Fredoka({ subsets: ['latin'], weight: ['500', '600'], variable: '--font-display' });
const nunito = Nunito({ subsets: ['latin'], weight: ['400', '600', '700', '800'], variable: '--font-body' });

export const metadata: Metadata = {
  title: 'Swim Club enrolment',
  description: 'Enrol your children in swimming classes in a few taps.'
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
  themeColor: '#FFF7EC'
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={`${fredoka.variable} ${nunito.variable}`}>
      <body>
        <EnrolmentProvider>
          <div className="app">
            {children}
            <ConfirmationToast />
          </div>
        </EnrolmentProvider>
      </body>
    </html>
  );
}
