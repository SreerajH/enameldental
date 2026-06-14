import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' })

export const metadata: Metadata = {
  title: 'Enamel Dental Care | Dentist in TC Palya, Bengaluru',
  description:
    'Enamel Dental Care offers gentle, honest dental care in TC Palya, Bengaluru. Painless root canals, teeth cleaning, fillings & more. Rated 4.9★ by 276+ patients.',
  keywords:
    'dentist TC Palya, dental clinic Bengaluru, root canal Bengaluru, teeth cleaning TC Palya, Enamel Dental Care',
  openGraph: {
    title: 'Enamel Dental Care | Dentist in TC Palya, Bengaluru',
    description:
      'Gentle, honest dental care in TC Palya. Painless treatments, transparent advice. Rated 4.9★ by 276+ happy patients.',
    url: 'https://enameldentalcare.in',
    siteName: 'Enamel Dental Care',
    locale: 'en_IN',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Enamel Dental Care | Dentist in TC Palya, Bengaluru',
    description:
      'Gentle, honest dental care in TC Palya. Painless treatments, transparent advice. Rated 4.9★ by 276+ happy patients.',
  },
  robots: { index: true, follow: true },
}

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Dentist',
  name: 'Enamel Dental Care',
  url: 'https://enameldentalcare.in',
  telephone: '+918618130528',
  address: {
    '@type': 'PostalAddress',
    streetAddress:
      '13 Ground Floor, Halehalli Road, Near LVS Gardenia Apartment, Maragondanahalli Main Rd',
    addressLocality: 'TC Palya, Halehalli',
    addressRegion: 'Karnataka',
    postalCode: '560036',
    addressCountry: 'IN',
  },
  geo: {
    '@type': 'GeoCoordinates',
    latitude: 12.9767,
    longitude: 77.6365,
  },
  openingHoursSpecification: [
    {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
      opens: '10:00',
      closes: '20:30',
    },
    {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: 'Sunday',
      opens: '10:00',
      closes: '14:00',
    },
  ],
  aggregateRating: {
    '@type': 'AggregateRating',
    ratingValue: '4.9',
    reviewCount: '276',
  },
  priceRange: '₹₹',
  paymentAccepted: 'Cash, Google Pay, Credit Card, Debit Card',
  currenciesAccepted: 'INR',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={inter.variable}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="bg-[#FAFAFA] text-[#1E293B] font-sans antialiased">
        {children}
      </body>
    </html>
  )
}
