import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import { Syne, Plus_Jakarta_Sans } from 'next/font/google';
import { Header, Footer } from '@/components/site-shell';
import { FloatingWhatsApp, MobileCta } from '@/components/lead-tools';
import { MotionProvider } from '@/components/motion-provider';
import './globals.css';
import './motion.css';

const syne = Syne({
  subsets: ['latin'],
  weight: ['600', '700', '800'],
  variable: '--font-display',
  display: 'swap',
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-body',
  display: 'swap',
});

export const metadata: Metadata = {
  title: {
    default: 'Classic Fitness | Built Through Discipline — HSR Layout, Bengaluru',
    template: '%s | Classic Fitness',
  },
  description:
    'Stronger bodies. Stronger minds. A stronger you. Classic Fitness is a neighborhood gym in HSR Layout, Bengaluru offering strength training, cardio, yoga, Zumba, kickboxing, personal training and transparent memberships.',
  openGraph: {
    title: 'Classic Fitness · HSR Layout, Bengaluru',
    description: 'Built through discipline. Stronger bodies. Stronger minds. A stronger you.',
    type: 'website',
    locale: 'en_IN',
  },
};

const localBusiness = {
  '@context': 'https://schema.org',
  '@type': 'SportsActivityLocation',
  name: 'Classic Fitness',
  description:
    'Fitness center in HSR Layout, Bengaluru offering strength training, cardio, personal training and group fitness options.',
  address: {
    '@type': 'PostalAddress',
    streetAddress: 'ITI Layout, HSR Layout Sector 2',
    addressLocality: 'Bengaluru',
    addressRegion: 'Karnataka',
    addressCountry: 'IN',
  },
  telephone: ['+91 8660562988', '+91 6364578148'],
  email: 'gousingalagi@gmail.com',
  openingHoursSpecification: [
    {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
      opens: '05:45',
      closes: '10:30',
    },
    {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
      opens: '17:00',
      closes: '22:00',
    },
    {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: 'Sunday',
      opens: '18:00',
      closes: '20:00',
    },
  ],
  aggregateRating: {
    '@type': 'AggregateRating',
    ratingValue: '4.7',
    reviewCount: '47',
  },
};

const structuredData = [
  localBusiness,
  {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: 'Classic Fitness',
    email: 'gousingalagi@gmail.com',
    telephone: ['+91 8660562988', '+91 6364578148'],
  },
  {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: 'Classic Fitness — HSR Layout, Bengaluru',
  },
];

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="en" data-scroll-behavior="smooth" className={`${syne.variable} ${jakarta.variable}`}>
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
        <Header />
        <main id="main-content">
          <MotionProvider>{children}</MotionProvider>
        </main>
        <Footer />
        <FloatingWhatsApp />
        <MobileCta />
      </body>
    </html>
  );
}
