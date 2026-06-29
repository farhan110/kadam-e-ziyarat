'use client'
import { motion } from 'framer-motion'
import Link from 'next/link'
import { TextReveal, FadeUp, StaggerReveal, LineDraw, MagneticButton } from '@/components/GSAPAnimations'

const services = [
  { title: 'Complete Ziyarat Packages', desc: 'End-to-end pilgrimage packages covering Iraq and Iran. Includes flights, visa, hotels near shrines, local transport, guided Ziyarat, and daily meals.', num: '01' },
  { title: 'Visa Processing', desc: 'Full visa assistance for Iraq and Iran for all nationalities. We handle applications, documentation, and approvals so you can focus on preparation.', num: '02' },
  { title: 'Hotel Reservations', desc: 'Verified hotels walking distance from holy shrines. Economy, Standard, and Premium options to match every budget and preference.', num: '03' },
  { title: 'Ground Transport', desc: 'Air-conditioned buses and private vehicles for intercity travel. Airport transfers, city transport, and Ziyarat route coverage included.', num: '04' },
  { title: 'Local Guides', desc: 'Experienced multilingual guides who explain the spiritual significance of each shrine and assist with all Ziyarat rituals and protocols.', num: '05' },
  { title: '24/7 Support', desc: 'Round-the-clock customer support via WhatsApp, phone, and email. On-ground teams in both Iraq and Iran for real-time assistance.', num: '06' },
  { title: 'Group & Family Tours', desc: 'Special arrangements for families and community groups. Private buses, dedicated guides, and flexible scheduling for group needs.', num: '07' },
  { title: 'Arbaeen Walk Support', desc: 'Dedicated Arbaeen packages including walk registration, tent arrangements along the route, medical support, and coordination.', num: '08' },
]

export default function ServicesPage() {
  return (
    <>
      <section className="relative min-h-[60vh] flex items-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-[#0a0a0a] via-[#0D4A2B]/25 to-[#0a0a0a]" />
        <div className="absolute inset-0 islamic-pattern" />
        <div className="relative max-w-7xl mx-auto px-6 lg:px-8 py-40">
          <TextReveal className="text-5xl lg:text-7xl font-heading font-bold text-white mb-6">
            Our Services
          </TextReveal>
          <FadeUp delay={0.4}>
            <p className="text-white/30 text-lg max-w-2xl">Everything you need for a seamless, spiritually fulfilling pilgrimage experience.</p>
          </FadeUp>
        </div>
      </section>

      <section className="py-28 section-dark relative">
        <div className="absolute inset-0 islamic-pattern opacity-15" />
        <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
          <StaggerReveal className="grid md:grid-cols-2 gap-6">
            {services.map((s) => (
              <motion.div
                key={s.num}
                whileHover={{ y: -5, scale: 1.01 }}
                transition={{ duration: 0.4 }}
                className="group p-8 rounded-2xl glass border border-[#C9A84C]/5 hover:border-[#C9A84C]/20 transition-all duration-700 relative overflow-hidden"
              >
                <span className="absolute top-4 right-6 text-7xl font-heading font-bold text-[#C9A84C]/[0.03] group-hover:text-[#C9A84C]/[0.07] transition-all duration-700">{s.num}</span>
                <div className="relative flex items-start gap-5">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#C9A84C]/20 to-transparent flex items-center justify-center text-[#C9A84C] font-mono text-sm font-bold flex-shrink-0 border border-[#C9A84C]/10">
                    {s.num}
                  </div>
                  <div>
                    <h3 className="font-heading font-bold text-white text-xl mb-2 group-hover:text-[#C9A84C] transition-colors duration-500">{s.title}</h3>
                    <p className="text-white/25 text-sm leading-relaxed">{s.desc}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </StaggerReveal>
        </div>
      </section>

      <section className="py-28 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-[#0D4A2B]/40 to-[#0a0a0a]" />
        <div className="absolute inset-0 islamic-pattern opacity-20" />
        <div className="relative max-w-3xl mx-auto px-6 text-center">
          <TextReveal className="text-4xl lg:text-5xl font-heading font-bold text-white mb-6">
            Need a Custom Package?
          </TextReveal>
          <FadeUp delay={0.3}>
            <p className="text-white/30 mb-10">We create tailored Ziyarat packages for individuals, families, and groups. Tell us your needs.</p>
            <MagneticButton href="/contact" className="px-12 py-5 bg-gradient-to-r from-[#C9A84C] to-[#E8D48B] text-[#0D4A2B] font-bold rounded-full text-lg hover:shadow-2xl hover:shadow-[#C9A84C]/30 transition-all duration-500">
              Get in Touch
            </MagneticButton>
          </FadeUp>
        </div>
      </section>
    </>
  )
}
