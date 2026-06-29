import PackagePage from '@/components/PackagePage'

export const metadata = {
  title: 'Iran Ziyarat Packages 2026 | Mashhad, Qom, Shiraz | Kadam-e-Ziyarat',
  description: 'Book Iran Ziyarat packages. Visit Mashhad, Qom & Shiraz holy shrines with guided tours.',
}

export default function IranPackages() {
  return (
    <PackagePage
      title="Iran Ziyarat"
      subtitle="Mashhad, Qom & Shiraz — Holy Shrines of Iran"
      description="Iran offers a deeply moving pilgrimage experience. Visit the magnificent shrine of Imam Reza (A.S.) in Mashhad, Hazrat Masuma (S.A.) in Qom, and the luminous Shah Cheragh in Shiraz."
      gradient="from-[#5C1A1A] to-[#3D0F0F]"
      highlights={[
        'Mashhad, Qom & Shiraz covered',
        '7-12 day itineraries',
        'Hotels near all shrines',
        'Complete visa processing',
      ]}
      tiers={[
        { name: 'Economy', price: '$500', features: ['Standard hotels', '7-10 Days', 'Shared transport', 'Daily meals', 'Guided Ziyarat'] },
        { name: 'Standard', price: '$800', features: ['Quality hotels', '10-12 Days', 'AC transport', 'All meals included', 'Full shrine coverage'] },
        { name: 'Premium', price: '$1,200+', features: ['Luxury hotels', '10-12 Days', 'Private vehicle', 'Premium dining', 'VIP access where available'] },
      ]}
      itinerary={[
        { day: 'D1', title: 'Arrival in Mashhad', desc: 'Airport pickup, hotel check-in near Haram of Imam Reza (A.S.).' },
        { day: 'D2-4', title: 'Mashhad Ziyarat', desc: 'Shrine of Imam Reza (A.S.), Goharshad Mosque, Nader Shah Museum, and local holy sites.' },
        { day: 'D5', title: 'Transfer to Qom', desc: 'Domestic flight or road transfer to Qom.' },
        { day: 'D6-7', title: 'Qom Ziyarat', desc: 'Shrine of Hazrat Masuma (S.A.), Jamkaran Mosque, and Qom seminary visits.' },
        { day: 'D8', title: 'Transfer to Shiraz', desc: 'Road or air transfer to Shiraz.' },
        { day: 'D9', title: 'Shiraz Ziyarat', desc: 'Shah Cheragh Shrine, Nasir al-Mulk Mosque, Persepolis optional.' },
        { day: 'D10', title: 'Departure', desc: 'Airport transfer. Departure from Shiraz or Tehran.' },
      ]}
      inclusions={[
        'Hotel accommodation near shrines',
        'Daily meals',
        'All intercity transport',
        'Guided Ziyarat at each city',
        'Airport transfers',
        'Iran visa processing',
        'Multilingual guide',
        'Travel insurance assistance',
      ]}
    />
  )
}
