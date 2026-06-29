'use client'
import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { TextReveal, FadeUp, StaggerReveal } from '@/components/GSAPAnimations'

const faqs = [
  { q: 'What countries do you offer Ziyarat packages for?', a: 'We offer packages for Iraq (Karbala, Najaf, Kazmain, Samarra) and Iran (Mashhad, Qom, Shiraz). We also have combined Iraq + Iran packages and special Arbaeen packages.' },
  { q: 'How much do your packages cost?', a: 'Iraq packages start from $400, Iran packages from $500, combined Iraq + Iran from $1,200, and Arbaeen special from $800. Each package has Economy, Standard, and Premium tiers.' },
  { q: 'Do you provide visa assistance?', a: 'Yes, we handle complete visa processing for both Iraq and Iran for all nationalities. Our team manages applications, documentation, and follow-ups.' },
  { q: 'How close are the hotels to the shrines?', a: 'We book verified hotels within walking distance of the holy shrines. Premium packages include hotels directly adjacent to the haram.' },
  { q: 'Can I book a private or family tour?', a: 'Yes, we arrange private tours for families and small groups with dedicated guides, private transport, and flexible scheduling.' },
  { q: 'What is included in the packages?', a: 'All packages include visa processing, hotel accommodation, local transport, guided Ziyarat, and daily meals. Premium packages add extras like VIP seating and closer hotel proximity.' },
  { q: 'How do I book a package?', a: 'Contact us via WhatsApp, email, or phone. Our team will help you choose the right package, process your visa, and handle all logistics.' },
  { q: 'Is the Arbaeen walk included?', a: 'Yes, our Arbaeen Special package includes walk registration, tent arrangements along the Najaf-Karbala route, medical support, and full coordination.' },
]

function FAQItem({ faq, isOpen, toggle }: { faq: typeof faqs[0], isOpen: boolean, toggle: () => void }) {
  return (
    <motion.div
      whileHover={{ x: 4 }}
      className={`rounded-2xl border transition-all duration-500 overflow-hidden ${
        isOpen ? 'border-[#C9A84C]/20 bg-[#C9A84C]/[0.02]' : 'border-[#C9A84C]/5 glass'
      }`}
    >
      <button
        onClick={toggle}
        className="w-full flex items-center justify-between p-6 text-left"
        data-hover
      >
        <span className={`font-heading font-bold transition-colors duration-300 pr-4 ${isOpen ? 'text-[#C9A84C]' : 'text-white'}`}>
          {faq.q}
        </span>
        <motion.span
          animate={{ rotate: isOpen ? 45 : 0 }}
          className="text-[#C9A84C]/40 text-2xl flex-shrink-0"
        >
          +
        </motion.span>
      </button>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            <p className="px-6 pb-6 text-white/25 text-sm leading-relaxed">{faq.a}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  )
}

export default function FAQPage() {
  const [openIndex, setOpenIndex] = useState<number | null>(0)

  return (
    <>
      <section className="relative min-h-[50vh] flex items-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-[#0a0a0a] via-[#0D4A2B]/20 to-[#0a0a0a]" />
        <div className="absolute inset-0 islamic-pattern" />
        <div className="relative max-w-7xl mx-auto px-6 lg:px-8 py-40">
          <TextReveal className="text-5xl lg:text-7xl font-heading font-bold text-white mb-6">
            Frequently Asked Questions
          </TextReveal>
          <FadeUp delay={0.4}>
            <p className="text-white/30 text-lg max-w-xl">Everything you need to know about our Ziyarat packages and services.</p>
          </FadeUp>
        </div>
      </section>

      <section className="py-28 section-dark relative">
        <div className="absolute inset-0 islamic-pattern opacity-10" />
        <div className="relative max-w-3xl mx-auto px-6 lg:px-8">
          <StaggerReveal className="space-y-4">
            {faqs.map((faq, i) => (
              <FAQItem
                key={i}
                faq={faq}
                isOpen={openIndex === i}
                toggle={() => setOpenIndex(openIndex === i ? null : i)}
              />
            ))}
          </StaggerReveal>
        </div>
      </section>
    </>
  )
}
