import PackagePage from '@/components/PackagePage'

export const metadata = {
  title: 'Iraq Ziyarat Packages 2026 | Karbala, Najaf, Baghdad Tours | Kadam-e-Ziyarat',
  description: 'Book Iraq Ziyarat packages for 2026. Visit Karbala, Najaf, Kazmain, Baghdad & Samarra.',
}

export default function IraqPackages() {
  return (
    <PackagePage
      title="Iraq Ziyarat"
      subtitle="Packages 2026 — Karbala, Najaf & Beyond"
      description="Iraq is home to some of the holiest sites in Shia Islam. Visit the shrines of Imam Hussain (A.S.) in Karbala, Imam Ali (A.S.) in Najaf, and the golden-domed shrines of Kazmain and Samarra."
      gradient="from-[#0D4A2B] to-[#1A6B3C]"
      highlights={[
        'Karbala, Najaf, Kazmain & Samarra',
        '8-14 day itineraries available',
        'Hotels walking distance from shrines',
        'Experienced multilingual guides',
      ]}
      tiers={[
        { name: 'Budget', price: '$400', features: ['Standard hotels', '8-10 Days', 'Shared transport', 'Daily meals', 'Guided Ziyarat'] },
        { name: 'Standard', price: '$750', features: ['Quality hotels near shrine', '10-14 Days', 'AC transport', 'Daily meals', 'Full Ziyarat coverage'] },
        { name: 'Premium', price: '$1,500+', features: ['Luxury hotels, Haram view', '10-14 Days', 'Private transport', 'Premium meals', 'VIP guided Ziyarat'] },
      ]}
      itinerary={[
        { day: 'D1', title: 'Arrival', desc: 'Arrive Najaf Airport. Transfer to hotel. Rest.' },
        { day: 'D2-3', title: 'Najaf Ziyarat', desc: 'Shrine of Imam Ali (A.S.), Masjid-e-Kufa, Masjid-e-Sahla, Wadi-us-Salaam.' },
        { day: 'D4', title: 'Transfer to Karbala', desc: 'Check-in near shrines. Evening Ziyarat of Imam Hussain (A.S.) & Abbas (A.S.).' },
        { day: 'D5-7', title: 'Karbala Ziyarat', desc: 'All Maqamat including Hazrat Hur, Khaimgah, Tal-e-Zainabiyya.' },
        { day: 'D8', title: 'Kazmain', desc: 'Ziyarat of 7th & 9th Imams in Baghdad.' },
        { day: 'D9', title: 'Samarra', desc: 'Shrines of 10th & 11th Imams, Sardab of Imam Mahdi (A.T.F.S.).' },
        { day: 'D10-11', title: 'Final Days', desc: 'Return to Karbala/Najaf for final Ziyarat. Airport transfer.' },
      ]}
      inclusions={[
        'Hotel accommodation (sharing basis)',
        'Daily meals (breakfast, lunch, dinner)',
        'AC transport for all transfers',
        'Guided Ziyarat at all shrines',
        'Airport pickup and drop-off',
        'Visa processing assistance',
        'On-ground support team',
        'Short package (7N/8D) available',
        'Ground-only package from $400',
      ]}
    />
  )
}
