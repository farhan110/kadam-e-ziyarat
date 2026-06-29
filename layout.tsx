'use client'
import { useState } from 'react'
import { motion } from 'framer-motion'
import { TextReveal, FadeUp, ScaleIn, LineDraw, MagneticButton } from '@/components/GSAPAnimations'

const contactMethods = [
  { label: 'WhatsApp', value: '+92 XXX XXXXXXX', desc: 'Fastest response. Message us anytime.' },
  { label: 'Email', value: 'info@kadameziyarat.com', desc: 'For detailed inquiries and documents.' },
  { label: 'Phone', value: '+92 XXX XXXXXXX', desc: 'Mon - Sat, 9AM - 9PM (PKT).' },
]

export default function ContactPage() {
  const [formData, setFormData] = useState({ name: '', email: '', phone: '', package: '', message: '' })

  return (
    <>
      <section className="relative min-h-[50vh] flex items-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-[#0a0a0a] via-[#0D4A2B]/25 to-[#0a0a0a]" />
        <div className="absolute inset-0 islamic-pattern" />
        <div className="relative max-w-7xl mx-auto px-6 lg:px-8 py-40">
          <TextReveal className="text-5xl lg:text-7xl font-heading font-bold text-white mb-6">
            Contact Us
          </TextReveal>
          <FadeUp delay={0.4}>
            <p className="text-white/30 text-lg max-w-xl">Ready to plan your Ziyarat? Reach out via WhatsApp, email, or fill the form below.</p>
          </FadeUp>
        </div>
      </section>

      <section className="py-28 section-dark relative">
        <div className="absolute inset-0 islamic-pattern opacity-10" />
        <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16">
            {/* Contact Info */}
            <div>
              <FadeUp><span className="text-[#C9A84C]/40 text-sm uppercase tracking-[0.3em] block mb-4">Get in Touch</span></FadeUp>
              <TextReveal className="text-3xl lg:text-4xl font-heading font-bold text-white mb-8">
                We are here to help you plan
              </TextReveal>
              <FadeUp delay={0.3}>
                <LineDraw className="mb-8" />
              </FadeUp>
              <div className="space-y-6">
                {contactMethods.map((m, i) => (
                  <FadeUp key={i} delay={0.3 + i * 0.1}>
                    <div className="p-5 rounded-xl glass border border-[#C9A84C]/5 hover:border-[#C9A84C]/15 transition-all duration-300">
                      <span className="text-[#C9A84C]/40 text-xs uppercase tracking-wider block mb-1">{m.label}</span>
                      <span className="text-white font-heading font-bold text-lg block">{m.value}</span>
                      <span className="text-white/20 text-xs">{m.desc}</span>
                    </div>
                  </FadeUp>
                ))}
              </div>
            </div>

            {/* Form */}
            <ScaleIn>
              <div className="p-8 lg:p-10 rounded-3xl glass border border-[#C9A84C]/10 relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-[#C9A84C]/[0.02] to-transparent" />
                <form className="relative space-y-5" onSubmit={(e) => e.preventDefault()}>
                  {[
                    { name: 'name', label: 'Full Name', type: 'text', placeholder: 'Your full name' },
                    { name: 'email', label: 'Email', type: 'email', placeholder: 'your@email.com' },
                    { name: 'phone', label: 'Phone / WhatsApp', type: 'tel', placeholder: '+92 ...' },
                  ].map((f) => (
                    <div key={f.name}>
                      <label className="block text-white/20 text-xs uppercase tracking-wider mb-2">{f.label}</label>
                      <input
                        type={f.type}
                        placeholder={f.placeholder}
                        className="w-full bg-white/[0.03] border border-[#C9A84C]/10 rounded-xl px-4 py-3 text-white text-sm placeholder:text-white/15 focus:border-[#C9A84C]/30 focus:outline-none transition-colors duration-300"
                        value={(formData as any)[f.name]}
                        onChange={(e) => setFormData({ ...formData, [f.name]: e.target.value })}
                      />
                    </div>
                  ))}
                  <div>
                    <label className="block text-white/20 text-xs uppercase tracking-wider mb-2">Package Interest</label>
                    <select
                      className="w-full bg-white/[0.03] border border-[#C9A84C]/10 rounded-xl px-4 py-3 text-white/50 text-sm focus:border-[#C9A84C]/30 focus:outline-none transition-colors duration-300"
                      value={formData.package}
                      onChange={(e) => setFormData({ ...formData, package: e.target.value })}
                    >
                      <option value="">Select a package</option>
                      <option value="iraq">Iraq Ziyarat</option>
                      <option value="iran">Iran Ziyarat</option>
                      <option value="combined">Iraq + Iran Combined</option>
                      <option value="arbaeen">Arbaeen Special</option>
                      <option value="custom">Custom Package</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-white/20 text-xs uppercase tracking-wider mb-2">Message</label>
                    <textarea
                      rows={4}
                      placeholder="Tell us about your travel plans..."
                      className="w-full bg-white/[0.03] border border-[#C9A84C]/10 rounded-xl px-4 py-3 text-white text-sm placeholder:text-white/15 focus:border-[#C9A84C]/30 focus:outline-none transition-colors duration-300 resize-none"
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    />
                  </div>
                  <button
                    type="submit"
                    className="w-full py-4 bg-gradient-to-r from-[#C9A84C] to-[#E8D48B] text-[#0D4A2B] font-bold rounded-full text-sm hover:shadow-lg hover:shadow-[#C9A84C]/20 transition-all duration-500"
                    data-hover
                  >
                    Send Message
                  </button>
                </form>
              </div>
            </ScaleIn>
          </div>
        </div>
      </section>
    </>
  )
}
