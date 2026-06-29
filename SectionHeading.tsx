'use client'
import { useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import Link from 'next/link'
import { TextReveal, CharReveal, FadeUp, ScaleIn, StaggerReveal, Parallax, HorizontalScroll, AnimatedCounter, LineDraw, MagneticButton } from '@/components/GSAPAnimations'

const destinations = [
  { city: 'Karbala', shrine: 'Imam Hussain (A.S.) & Abbas (A.S.)', country: 'Iraq' },
  { city: 'Najaf', shrine: 'Imam Ali (A.S.)', country: 'Iraq' },
  { city: 'Kazmain', shrine: 'Imam Kadhim (A.S.) & Imam Jawad (A.S.)', country: 'Iraq' },
  { city: 'Samarra', shrine: 'Imam Hadi (A.S.) & Imam Askari (A.S.)', country: 'Iraq' },
  { city: 'Mashhad', shrine: 'Imam Reza (A.S.)', country: 'Iran' },
  { city: 'Qom', shrine: 'Hazrat Masuma (S.A.)', country: 'Iran' },
  { city: 'Shiraz', shrine: 'Shah Cheragh Shrine', country: 'Iran' },
]

const features = [
  { title: 'Comprehensive Packages', desc: 'Budget to premium tiers. Hotels near shrines, guided Ziyarat, transport, and daily meals included.', num: '01' },
  { title: 'Local Ground Support', desc: 'On-ground teams in Iraq and Iran providing 24/7 real-time assistance at every step.', num: '02' },
  { title: 'Visa Assistance', desc: 'Complete Iraq and Iran visa processing for all nationalities with hassle-free approvals.', num: '03' },
  { title: 'Hotels Near Shrines', desc: 'Verified hotels walking distance from the holy shrines. Economy to luxury options.', num: '04' },
]

const packages = [
  { title: 'Iraq Ziyarat', desc: 'Karbala, Najaf, Kazmain & Samarra', price: '$400', days: '8-14 Days', href: '/packages/iraq', gradient: 'from-[#0D4A2B] to-[#1A6B3C]' },
  { title: 'Iran Ziyarat', desc: 'Mashhad, Qom & Shiraz', price: '$500', days: '7-12 Days', href: '/packages/iran', gradient: 'from-[#5C1A1A] to-[#3D0F0F]' },
  { title: 'Combined Tour', desc: 'Iraq + Iran complete pilgrimage', price: '$1,200', days: '15-25 Days', href: '/packages/combined', gradient: 'from-[#0D4A2B] to-[#5C1A1A]' },
  { title: 'Arbaeen Special', desc: "World's largest peaceful gathering", price: '$800', days: '7-14 Days', href: '/packages/arbaeen', gradient: 'from-[#8B7332] to-[#C9A84C]' },
]

const testimonials = [
  { text: "Kadam-e-Ziyarat made our first Ziyarat to Karbala stress-free. The hotels were walking distance from the Haram, the guide was knowledgeable, and the food was excellent.", author: "Pilgrim from London, UK" },
  { text: "The Arbaeen package was exceptional. Everything from visa processing to ground transport was handled professionally. I have recommended Kadam-e-Ziyarat to my entire community.", author: "Pilgrim from Toronto, Canada" },
]

// Floating particles component
function FloatingParticles() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {[...Array(20)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute rounded-full"
          style={{
            width: Math.random() * 4 + 2,
            height: Math.random() * 4 + 2,
            background: `rgba(201, 168, 76, ${Math.random() * 0.4 + 0.1})`,
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
          }}
          animate={{
            y: [0, -80, 0],
            x: [0, Math.random() * 40 - 20, 0],
            opacity: [0, 0.8, 0],
            scale: [0, 1, 0],
          }}
          transition={{
            duration: Math.random() * 6 + 4,
            repeat: Infinity,
            delay: Math.random() * 4,
            ease: 'easeInOut',
          }}
        />
      ))}
    </div>
  )
}

export default function Home() {
  return (
    <>
      {/* ===== HERO SECTION ===== */}
      <section className="relative min-h-screen flex items-center overflow-hidden">
        {/* Animated gradient background */}
        <div className="absolute inset-0 bg-gradient-to-br from-[#0a0a0a] via-[#0D4A2B]/40 to-[#0a0a0a] animated-gradient" />
        <div className="absolute inset-0 islamic-pattern" />
        <FloatingParticles />

        {/* Radial glow */}
        <motion.div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full"
          style={{ background: 'radial-gradient(circle, rgba(201,168,76,0.08) 0%, transparent 70%)' }}
          animate={{ scale: [1, 1.2, 1], opacity: [0.5, 0.8, 0.5] }}
          transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
        />

        <div className="relative max-w-7xl mx-auto px-6 lg:px-8 py-40">
          <div className="max-w-4xl">
            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 2.4 }}
              className="inline-flex items-center gap-3 px-5 py-2.5 rounded-full border border-[#C9A84C]/20 bg-[#C9A84C]/5 mb-10"
            >
              <span className="w-2 h-2 rounded-full bg-[#C9A84C] animate-pulse" />
              <span className="text-[#C9A84C]/80 text-sm tracking-wide">Trusted by thousands of pilgrims worldwide</span>
            </motion.div>

            {/* Main Heading */}
            <motion.h1
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 2.6, duration: 0.01 }}
              className="text-5xl sm:text-6xl lg:text-8xl font-heading font-bold leading-[0.95] mb-8"
            >
              <CharReveal className="block text-white mb-2" delay={2.6}>Your Spiritual</CharReveal>
              <CharReveal className="block gold-text mb-2" delay={2.9}>Journey</CharReveal>
              <CharReveal className="block text-white" delay={3.2}>Starts Here</CharReveal>
            </motion.h1>

            {/* Subtitle */}
            <FadeUp delay={3.4} className="max-w-xl">
              <p className="text-lg lg:text-xl text-white/40 leading-relaxed">
                Experience the sacred shrines of Karbala, Najaf, Mashhad, and Qom with carefully planned Ziyarat tours designed for the devoted pilgrim.
              </p>
            </FadeUp>

            {/* CTA Buttons */}
            <FadeUp delay={3.6}>
              <div className="mt-10 flex flex-wrap gap-5">
                <MagneticButton
                  href="/contact"
                  className="px-10 py-5 bg-gradient-to-r from-[#C9A84C] to-[#E8D48B] text-[#0D4A2B] font-bold rounded-full text-lg hover:shadow-2xl hover:shadow-[#C9A84C]/25 transition-shadow duration-500"
                >
                  Book Your Ziyarat
                </MagneticButton>
                <MagneticButton
                  href="/packages/iraq"
                  className="px-10 py-5 border-2 border-[#C9A84C]/30 text-[#C9A84C] rounded-full text-lg hover:bg-[#C9A84C]/5 transition-all duration-500"
                >
                  Explore Packages
                </MagneticButton>
              </div>
            </FadeUp>

            {/* Stats */}
            <FadeUp delay={3.8}>
              <div className="mt-16 flex gap-12 lg:gap-16">
                {[
                  { value: 7, suffix: '+', label: 'Holy Cities' },
                  { value: 5, suffix: '', label: 'Package Tiers' },
                  { value: 60, suffix: '+', label: 'Countries Served' },
                ].map((stat) => (
                  <div key={stat.label}>
                    <div className="text-3xl lg:text-4xl font-bold text-[#C9A84C]">
                      <AnimatedCounter target={stat.value} suffix={stat.suffix} />
                    </div>
                    <div className="text-xs text-white/30 mt-1 uppercase tracking-wider">{stat.label}</div>
                  </div>
                ))}
              </div>
            </FadeUp>
          </div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <span className="text-[10px] text-white/20 uppercase tracking-[0.3em]">Scroll</span>
          <div className="w-[1px] h-12 bg-gradient-to-b from-[#C9A84C]/50 to-transparent" />
        </motion.div>
      </section>

      {/* ===== MARQUEE DIVIDER ===== */}
      <div className="py-6 border-y border-[#C9A84C]/10 overflow-hidden bg-[#050505]">
        <div className="marquee">
          <div className="marquee-inner flex items-center gap-8">
            {[...Array(2)].map((_, setIndex) => (
              <div key={setIndex} className="flex items-center gap-8">
                {['Karbala', 'Najaf', 'Kazmain', 'Samarra', 'Mashhad', 'Qom', 'Shiraz', 'Baghdad'].map((city) => (
                  <div key={`${setIndex}-${city}`} className="flex items-center gap-3 px-4">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#C9A84C]/40" />
                    <span className="text-white/20 text-sm font-heading whitespace-nowrap">{city}</span>
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ===== WHY CHOOSE US ===== */}
      <section className="py-32 lg:py-40 section-dark relative">
        <div className="absolute inset-0 islamic-pattern opacity-30" />
        <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-20 items-start">
            {/* Left - Heading */}
            <div className="lg:sticky lg:top-32">
              <FadeUp>
                <span className="text-[#C9A84C]/40 text-sm uppercase tracking-[0.3em] block mb-4">Why Choose Us</span>
              </FadeUp>
              <TextReveal className="text-4xl lg:text-6xl font-heading font-bold text-white leading-tight">
                Ziyarat is not just travel it is a sacred obligation
              </TextReveal>
              <FadeUp delay={0.3}>
                <LineDraw className="mt-8 mb-8" />
                <p className="text-white/30 text-lg leading-relaxed">
                  Every package we offer is designed with the pilgrim&apos;s spiritual needs at the center. From hotel selection to guide training, devotion drives every decision.
                </p>
              </FadeUp>
            </div>

            {/* Right - Features */}
            <StaggerReveal className="space-y-6">
              {features.map((f) => (
                <div
                  key={f.num}
                  className="tilt-card group"
                >
                  <div className="tilt-card-inner p-8 rounded-2xl glass border border-[#C9A84C]/5 hover:border-[#C9A84C]/20 transition-all duration-700 relative overflow-hidden">
                    <div className="absolute top-4 right-6 text-6xl font-heading font-bold text-[#C9A84C]/[0.03] group-hover:text-[#C9A84C]/[0.08] transition-all duration-700">
                      {f.num}
                    </div>
                    <div className="flex items-start gap-5">
                      <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#C9A84C]/20 to-transparent flex items-center justify-center text-[#C9A84C] font-mono text-sm font-bold flex-shrink-0 border border-[#C9A84C]/10">
                        {f.num}
                      </div>
                      <div>
                        <h3 className="font-heading font-bold text-white text-xl mb-2 group-hover:text-[#C9A84C] transition-colors duration-500">
                          {f.title}
                        </h3>
                        <p className="text-white/30 leading-relaxed text-sm">{f.desc}</p>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </StaggerReveal>
          </div>
        </div>
      </section>

      {/* ===== PACKAGES HORIZONTAL SCROLL ===== */}
      <section className="section-darker relative">
        <div className="absolute inset-0 bg-gradient-to-b from-[#0a0a0a] to-[#0D4A2B]/20" />
        <div className="relative py-32">
          <div className="max-w-7xl mx-auto px-6 lg:px-8 mb-16">
            <FadeUp>
              <span className="text-[#C9A84C]/40 text-sm uppercase tracking-[0.3em] block mb-4">Packages</span>
            </FadeUp>
            <TextReveal className="text-4xl lg:text-6xl font-heading font-bold text-white">
              Choose Your Sacred Journey
            </TextReveal>
          </div>

          <HorizontalScroll className="px-8 pb-4">
            {packages.map((pkg, i) => (
              <div key={i} className="w-[380px] lg:w-[420px] flex-shrink-0">
                <motion.div
                  whileHover={{ y: -12 }}
                  transition={{ duration: 0.5, ease: [0.25, 0.46, 0.45, 0.94] }}
                  className="h-full rounded-3xl overflow-hidden border border-[#C9A84C]/10 hover:border-[#C9A84C]/30 bg-[#111] transition-all duration-700 group relative"
                >
                  {/* Top gradient bar */}
                  <div className={`h-1.5 bg-gradient-to-r ${pkg.gradient}`} />

                  {/* Hover glow */}
                  <div className="absolute inset-0 bg-gradient-to-b from-[#C9A84C]/[0.02] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700" />

                  <div className="relative p-8 lg:p-10">
                    <span className="text-[#C9A84C]/20 text-7xl font-heading font-bold absolute top-4 right-6">
                      {String(i + 1).padStart(2, '0')}
                    </span>

                    <h3 className="font-heading font-bold text-white text-2xl lg:text-3xl mb-2 group-hover:text-[#C9A84C] transition-colors duration-500">
                      {pkg.title}
                    </h3>
                    <p className="text-white/30 text-sm mb-2">{pkg.desc}</p>
                    <p className="text-white/20 text-xs mb-8">{pkg.days}</p>

                    <div className="mb-8">
                      <span className="text-[10px] text-white/20 uppercase tracking-wider block mb-1">Starting from</span>
                      <span className="text-4xl font-bold gold-text">{pkg.price}</span>
                    </div>

                    <Link
                      href={pkg.href}
                      className="inline-flex items-center gap-3 px-7 py-3.5 rounded-full border border-[#C9A84C]/20 text-[#C9A84C] text-sm font-semibold hover:bg-[#C9A84C] hover:text-[#0a0a0a] hover:border-[#C9A84C] transition-all duration-500 group/btn"
                      data-hover
                    >
                      View Details
                      <svg className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                      </svg>
                    </Link>
                  </div>
                </motion.div>
              </div>
            ))}
          </HorizontalScroll>
        </div>
      </section>

      {/* ===== DESTINATIONS GRID ===== */}
      <section className="py-32 lg:py-40 section-dark relative">
        <div className="absolute inset-0 islamic-pattern opacity-20" />
        <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
          <div className="text-center mb-20">
            <FadeUp>
              <span className="text-[#C9A84C]/40 text-sm uppercase tracking-[0.3em] block mb-4">Destinations</span>
            </FadeUp>
            <TextReveal className="text-4xl lg:text-6xl font-heading font-bold text-white">
              Sacred Cities Await You
            </TextReveal>
          </div>

          <StaggerReveal className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {destinations.map((d, i) => (
              <motion.div
                key={i}
                whileHover={{ scale: 1.03, y: -5 }}
                transition={{ duration: 0.4 }}
                className="group p-6 rounded-2xl glass border border-[#C9A84C]/5 hover:border-[#C9A84C]/20 transition-all duration-700 relative overflow-hidden cursor-pointer"
                data-hover
              >
                {/* Background number */}
                <span className="absolute -bottom-4 -right-2 text-8xl font-heading font-bold text-[#C9A84C]/[0.03] group-hover:text-[#C9A84C]/[0.06] transition-all duration-700">
                  {String(i + 1).padStart(2, '0')}
                </span>

                <div className="relative">
                  <div className="flex items-center gap-3 mb-3">
                    <h3 className="font-heading font-bold text-white text-xl group-hover:text-[#C9A84C] transition-colors duration-500">
                      {d.city}
                    </h3>
                    <span className="px-2.5 py-1 rounded-full text-[10px] border border-[#C9A84C]/15 text-[#C9A84C]/60 font-medium">
                      {d.country}
                    </span>
                  </div>
                  <p className="text-white/25 text-sm leading-relaxed">{d.shrine}</p>
                </div>
              </motion.div>
            ))}
          </StaggerReveal>

          <FadeUp className="text-center mt-14">
            <MagneticButton
              href="/destinations"
              className="px-8 py-4 border border-[#C9A84C]/20 text-[#C9A84C] rounded-full hover:bg-[#C9A84C]/5 transition-all duration-500 text-sm font-semibold inline-flex items-center gap-3"
            >
              Explore All Destinations
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </MagneticButton>
          </FadeUp>
        </div>
      </section>

      {/* ===== TESTIMONIALS ===== */}
      <section className="py-32 section-darker relative">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#0D4A2B]/10 to-transparent" />
        <div className="relative max-w-6xl mx-auto px-6 lg:px-8">
          <div className="text-center mb-16">
            <FadeUp>
              <span className="text-[#C9A84C]/40 text-sm uppercase tracking-[0.3em] block mb-4">Testimonials</span>
            </FadeUp>
            <TextReveal className="text-4xl lg:text-5xl font-heading font-bold text-white">
              What Our Pilgrims Say
            </TextReveal>
          </div>

          <StaggerReveal className="grid md:grid-cols-2 gap-8">
            {testimonials.map((t, i) => (
              <ScaleIn key={i} delay={i * 0.15}>
                <div className="p-8 lg:p-10 rounded-3xl glass border border-[#C9A84C]/5 hover:border-[#C9A84C]/15 transition-all duration-700 relative">
                  {/* Quote mark */}
                  <svg className="absolute top-6 right-8 w-12 h-12 text-[#C9A84C]/[0.06]" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10H14.017zM0 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151C7.546 6.068 5.983 8.789 5.983 11H10v10H0z" />
                  </svg>

                  <p className="text-white/40 text-lg leading-relaxed mb-6 italic">
                    &ldquo;{t.text}&rdquo;
                  </p>
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#C9A84C]/30 to-[#C9A84C]/5 border border-[#C9A84C]/10 flex items-center justify-center">
                      <span className="text-[#C9A84C] text-sm font-bold">
                        {t.author.split(' ').pop()?.charAt(0)}
                      </span>
                    </div>
                    <span className="text-white/20 text-sm">{t.author}</span>
                  </div>
                </div>
              </ScaleIn>
            ))}
          </StaggerReveal>
        </div>
      </section>

      {/* ===== CTA SECTION ===== */}
      <section className="py-32 lg:py-40 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-[#0D4A2B] via-[#0D4A2B]/80 to-[#3D0F0F]/80" />
        <div className="absolute inset-0 islamic-pattern opacity-20" />
        <FloatingParticles />

        {/* Large background text */}
        <Parallax speed={-0.2} className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <span className="text-[20vw] font-heading font-bold text-white/[0.015] select-none">
            ZIYARAT
          </span>
        </Parallax>

        <div className="relative max-w-4xl mx-auto px-6 lg:px-8 text-center">
          <FadeUp>
            <span className="text-[#C9A84C]/40 text-sm uppercase tracking-[0.3em] block mb-6">Begin Your Journey</span>
          </FadeUp>
          <TextReveal className="text-4xl sm:text-5xl lg:text-7xl font-heading font-bold text-white mb-8">
            Ready to Begin Your Ziyarat?
          </TextReveal>
          <FadeUp delay={0.3}>
            <p className="text-white/30 text-lg max-w-2xl mx-auto mb-12">
              Contact us today on WhatsApp, email, or phone. Our team is available around the clock to help you plan the journey of a lifetime.
            </p>
          </FadeUp>
          <FadeUp delay={0.5}>
            <div className="flex flex-wrap justify-center gap-5">
              <MagneticButton
                href="/contact"
                className="px-12 py-5 bg-gradient-to-r from-[#C9A84C] to-[#E8D48B] text-[#0D4A2B] font-bold rounded-full text-lg hover:shadow-2xl hover:shadow-[#C9A84C]/30 transition-all duration-500"
              >
                Contact Us Today
              </MagneticButton>
              <MagneticButton
                href="/packages/iraq"
                className="px-12 py-5 border-2 border-[#C9A84C]/30 text-[#C9A84C] rounded-full text-lg hover:bg-[#C9A84C]/10 transition-all duration-500"
              >
                Browse Packages
              </MagneticButton>
            </div>
          </FadeUp>
        </div>
      </section>
    </>
  )
}
