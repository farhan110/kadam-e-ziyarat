import type { Metadata } from 'next'
import './globals.css'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import Preloader from '@/components/Preloader'
import CustomCursor from '@/components/CustomCursor'
import SmoothScroll from '@/components/SmoothScroll'

export const metadata: Metadata = {
  title: 'Kadam-e-Ziyarat | Iraq & Iran Ziyarat Packages | Trusted Pilgrimage Tours',
  description: 'Book affordable Iraq and Iran Ziyarat packages with Kadam-e-Ziyarat. Guided tours to Karbala, Najaf, Mashhad, and Qom. Visa assistance, hotels near holy shrines, and 24/7 support.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="antialiased noise">
        <Preloader />
        <CustomCursor />
        <SmoothScroll>
          <Navbar />
          <main>{children}</main>
          <Footer />
        </SmoothScroll>
      </body>
    </html>
  )
}
