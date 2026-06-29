import PackagePage from '@/components/PackagePage'

export const metadata = {
  title: 'Iraq + Iran Combined Ziyarat | Complete Pilgrimage Tour | Kadam-e-Ziyarat',
  description: 'Complete Iraq and Iran Ziyarat in one trip. Visit all major holy shrines with our combined package.',
}

export default function CombinedPackages() {
  return (
    <PackagePage
      title="Iraq + Iran Combined"
      subtitle="The Complete Pilgrimage — All Holy Shrines in One Journey"
      description="Our most comprehensive package covering every major shrine in both Iraq and Iran. From Karbala and Najaf to Mashhad and Qom — experience the full spiritual journey."
      gradient="from-[#0D4A2B] to-[#5C1A1A]"
      highlights={[
        'All 7 holy cities covered',
        '15-25 day complete journey',
        'Both Iraq & Iran visas handled',
        'Seamless cross-border logistics',
      ]}
      tiers={[
        { name: 'Economy', price: '$1,200', features: ['Standard hotels', '15-20 Days', 'Group transport', 'All meals', 'Both country visas'] },
        { name: 'Standard', price: '$2,000', features: ['Quality hotels', '18-22 Days', 'AC transport', 'Premium meals', 'Full shrine coverage'] },
        { name: 'Premium', price: '$3,000+', features: ['Luxury accommodation', '20-25 Days', 'Private vehicle', 'Five-star dining', 'VIP experience'] },
      ]}
      itinerary={[
        { day: 'D1-3', title: 'Najaf', desc: 'Arrival, Imam Ali (A.S.) shrine, Kufa Mosque, Wadi-us-Salaam.' },
        { day: 'D4-8', title: 'Karbala', desc: 'Imam Hussain (A.S.) & Abbas (A.S.), all Maqamat, day trips to Kazmain & Samarra.' },
        { day: 'D9', title: 'Border Crossing', desc: 'Transfer from Iraq to Iran via Mehran border.' },
        { day: 'D10-13', title: 'Mashhad', desc: 'Imam Reza (A.S.) shrine, Goharshad Mosque, local Ziyarat.' },
        { day: 'D14-15', title: 'Qom', desc: 'Hazrat Masuma (S.A.), Jamkaran Mosque.' },
        { day: 'D16-17', title: 'Shiraz', desc: 'Shah Cheragh shrine, cultural sites.' },
        { day: 'D18', title: 'Departure', desc: 'Airport transfer and departure.' },
      ]}
      inclusions={[
        'Iraq and Iran visa processing',
        'Hotel accommodation throughout',
        'All meals included',
        'Intercity and cross-border transport',
        'Guided Ziyarat in every city',
        'Airport transfers both countries',
        'Multilingual guides',
        'On-ground teams in both countries',
        '24/7 WhatsApp support',
      ]}
    />
  )
}
