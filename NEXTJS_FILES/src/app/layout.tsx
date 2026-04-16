import type { Metadata } from 'next'
import './globals.css'
import { Navbar } from '@/components/Navbar'
import { Footer } from '@/components/Footer'

export const metadata: Metadata = {
  title: 'California Training Institute - Digital Skills For All',
  description: 'California Training Institute (CTI) is a digital skills training institute in Ethiopia providing international-standard digital education adapted to local context.',
  keywords: ['digital marketing', 'web development', 'SEO', 'social media', 'cyber security', 'IT training', 'Ethiopia', 'Addis Ababa'],
  authors: [{ name: 'California Training Institute' }],
  openGraph: {
    title: 'California Training Institute - Digital Skills For All',
    description: 'Master digital skills with international-standard training adapted to the Ethiopian context.',
    type: 'website',
    locale: 'en_US',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  )
}
