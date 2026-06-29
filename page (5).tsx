'use client'
import { motion } from 'framer-motion'
import { TextReveal, FadeUp, StaggerReveal, ScaleIn, LineDraw } from '@/components/GSAPAnimations'

const iraqDestinations = [
  { city: 'Karbala', shrine: 'Imam Hussain (A.S.) & Hazrat Abbas (A.S.)', desc: 'The holiest city for Shia Muslims. Home to the shrine of Imam Hussain (A.S.), the grandson of Prophet Muhammad (PBUH), who was martyred here in 680 AD.' },
  { city: 'Najaf', shrine: 'Imam Ali (A.S.)', desc: 'Contains the shrine of Imam Ali (A.S.), the first Imam and cousin of the Prophet. Also home to the vast Wadi-us-Salaam cemetery.' },
  { city: 'Kazmain (Baghdad)', shrine: 'Imam Musa al-Kadhim (A.S.) & Imam Muhammad al-Jawad (A.S.)', desc: 'The golden-domed shrine in Baghdad housing the 7th and 9th Imams. A must-visit for every pilgrim.' },
  { city: 'Samarra', shrine: 'Imam Ali al-Hadi (A.S.) & Imam Hasan al-Askari (A.S.)', desc: 'Houses the shrines of the 10th and 11th Imams, and the site of the occultation of the 12th Imam.' },
]

const iranDestinations = [
  { city: 'Mashhad', shrine: 'Imam Reza (A.S.)', desc: 'Iran\'s holiest city, home to the magnificent shrine of the 8th Imam. Visited by over 25 million pilgrims annually.' },
  { city: 'Qom', shrine: 'Hazrat Masuma (S.A.)', desc: 'A major center of Shia scholarship housing the shrine of Fatimah Masumah, sister of Imam Reza (A.S.).' },
  { city: 'Shiraz', shrine: 'Shah Cheragh', desc: 'The luminous mirror-mosaic shrine of Ahmad ibn Musa, brother of Imam Reza (A.S.). One of the most beautiful shrines in Iran.' },
]

export default function DestinationsPage() {
  return (
    <>
      <section className="relative min-h-[60vh] flex items-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-[#0a0a0a] via-[#0D4A2B]/30 to-[#0a0a0a]" />
        <div className="absolute inset-0 islamic-pattern" />
        <div className="relative max-w-7xl mx-auto px-6 lg:px-8 py-40">
          <TextReveal className="text-5xl lg:text-7xl font-heading font-bold text-white mb-6">
            Sacred Destinations
          </TextReveal>
          <FadeUp delay={0.4}>
            <p className="text-white/30 text-lg max-w-2xl">Every city on our itinerary holds deep spiritual significance. Explore the holy shrines of Iraq and Iran.</p>
          </FadeUp>
        </div>
      </section>

      {/* Iraq */}
      <section className="py-28 section-dark relative">
        <div className="absolute inset-0 islamic-pattern opacity-20" />
        <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
          <FadeUp><span className="text-[#C9A84C]/40 text-sm uppercase tracking-[0.3em] block mb-4">Iraq</span></FadeUp>
          <TextReveal className="text-4xl lg:text-5xl font-heading font-bold text-white mb-12">
            Holy Cities of Iraq
          </TextReveal>
          <StaggerReveal className="space-y-6">
            {iraqDestinations.map((d, i) => (
              <motion.div
                key={i}
                whileHover={{ x: 8 }}
                className="group flex gap-8 p-8 rounded-2xl glass border border-[#C9A84C]/5 hover:border-[#C9A84C]/20 transition-all duration-700 relative overflow-hidden"
              >
                <span className="absolute top-4 right-6 text-8xl font-heading font-bold text-[#C9A84C]/[0.03]">{String(i + 1).padStart(2, '0')}</span>
                <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-[#0D4A2B]/40 to-transparent flex items-center justify-center text-[#C9A84C] font-heading text-2xl font-bold flex-shrink-0 border border-[#C9A84C]/10">
                  {d.city[0]}
                </div>
                <div className="relative">
                  <h3 className="font-heading font-bold text-white text-2xl mb-1 group-hover:text-[#C9A84C] transition-colors duration-500">{d.city}</h3>
                  <p className="text-[#C9A84C]/40 text-sm mb-3">{d.shrine}</p>
                  <p className="text-white/25 text-sm leading-relaxed">{d.desc}</p>
                </div>
              </motion.div>
            ))}
          </StaggerReveal>
        </div>
      </section>

      {/* Iran */}
      <section className="py-28 section-darker relative">
        <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
          <FadeUp><span className="text-[#C9A84C]/40 text-sm uppercase tracking-[0.3em] block mb-4">Iran</span></FadeUp>
          <TextReveal className="text-4xl lg:text-5xl font-heading font-bold text-white mb-12">
            Holy Cities of Iran
          </TextReveal>
          <StaggerReveal className="space-y-6">
            {iranDestinations.map((d, i) => (
              <motion.div
                key={i}
                whileHover={{ x: 8 }}
                className="group flex gap-8 p-8 rounded-2xl glass border border-[#C9A84C]/5 hover:border-[#C9A84C]/20 transition-all duration-700 relative overflow-hidden"
              >
                <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-[#5C1A1A]/40 to-transparent flex items-center justify-center text-[#C9A84C] font-heading text-2xl font-bold flex-shrink-0 border border-[#C9A84C]/10">
                  {d.city[0]}
                </div>
                <div>
                  <h3 className="font-heading font-bold text-white text-2xl mb-1 group-hover:text-[#C9A84C] transition-colors duration-500">{d.city}</h3>
                  <p className="text-[#C9A84C]/40 text-sm mb-3">{d.shrine}</p>
                  <p className="text-white/25 text-sm leading-relaxed">{d.desc}</p>
                </div>
              </motion.div>
            ))}
          </StaggerReveal>
        </div>
      </section>
    </>
  )
}
