import type { Metadata } from 'next';
import { Archivo } from 'next/font/google';
import './globals.css';

const archivo = Archivo({
  subsets: ['latin'],
  axes: ['wdth'],
  variable: '--font-archivo',
});

export const metadata: Metadata = {
  title: 'Wenhao Tan, full-stack product engineer',
  description:
    'Wenhao Tan builds and runs web products end to end, including Driftclip, a live SaaS for sharing text, images and files between devices.',
  icons: '/avatar.jpg',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={archivo.variable}>
      <body className="font-sans">{children}</body>
    </html>
  );
}
