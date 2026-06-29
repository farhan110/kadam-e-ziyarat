import PackagePage from '@/components/PackagePage'

export const metadata = {
  title: "Arbaeen Walk Special Package 2026 | World's Largest Gathering | Kadam-e-Ziyarat",
  description: "Join the world's largest peaceful gathering. Arbaeen walk from Najaf to Karbala with full support.",
}

export default function ArbaeenPackages() {
  return (
    <PackagePage
      title="Arbaeen Special"
      subtitle="The World's Largest Peaceful Gathering"
      description="Every year, over 25 million pilgrims walk from Najaf to Karbala to commemorate the Arbaeen of Imam Hussain (A.S.). Join this life-changing spiritual experience with full logistical support."
      gradient="from-[#8B7332] to-[#C9A84C]"
      highlights={[
        '25+ million pilgrims annually',
        'Full walk support & coordination',
        'Tent arrangements along route',
        'Medical and emergency support',
      ]}
      tiers={[
        { name: 'Walk Package', price: '$800', features: ['Tent arrangements on route', '7-10 Days', 'Walk registration', 'Medical support', 'Group coordination'] },
        { name: 'Standard', price: '$1,200', features: ['Hotels + walk support', '10-14 Days', 'Pre & post walk Ziyarat', 'All meals', 'Dedicated guide'] },
        { name: 'Premium', price: '$2,000+', features: ['Luxury stay + VIP walk', '10-14 Days', 'Private support vehicle', 'Premium arrangements', 'Extended Ziyarat tour'] },
      ]}
      itinerary={[
        { day: 'D1-2', title: 'Arrival in Najaf', desc: 'Airport pickup, hotel check-in, Ziyarat of Imam Ali (A.S.), walk preparation briefing.' },
        { day: 'D3', title: 'Walk Begins', desc: 'Begin the sacred walk from Najaf toward Karbala. Tent rest stops arranged.' },
        { day: 'D4-5', title: 'Walking Days', desc: 'Continue the 80km journey with group. Meals and water provided at mawkib stops.' },
        { day: 'D6', title: 'Arrival in Karbala', desc: 'Reach Karbala. Ziyarat of Imam Hussain (A.S.) on Arbaeen day.' },
        { day: 'D7-8', title: 'Karbala Ziyarat', desc: 'Extended Ziyarat in Karbala, visit all Maqamat and holy sites.' },
        { day: 'D9', title: 'Optional Extensions', desc: 'Day trip to Kazmain and Samarra (Premium packages).' },
        { day: 'D10', title: 'Departure', desc: 'Airport transfer and departure.' },
      ]}
      inclusions={[
        'Iraq visa processing',
        'Walk registration & coordination',
        'Tent arrangements on the route',
        'Meals and water throughout',
        'Medical and emergency support',
        'Hotel accommodation pre/post walk',
        'Airport transfers',
        'Group guide and leadership',
        'Communication devices for safety',
      ]}
    />
  )
}
