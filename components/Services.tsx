'use client'

import FadeUp from './FadeUp'

const services = [
  {
    icon: '🦷',
    title: 'Root Canal Treatment',
    desc: 'Completely painless, single-sitting where possible. Using the latest rotary endodontic equipment for faster healing and zero discomfort.',
  },
  {
    icon: '🪥',
    title: 'Tooth Extraction & Wisdom Tooth Removal',
    desc: 'Gentle extractions including impacted wisdom teeth, with clear aftercare guidance and minimal recovery time.',
  },
  {
    icon: '✨',
    title: 'Dental Fillings & Cavity Treatment',
    desc: 'Tooth-colored composite fillings that blend naturally. Early cavity treatment to preserve your natural tooth structure.',
  },
  {
    icon: '🧼',
    title: 'Teeth Cleaning & Scaling',
    desc: 'Professional ultrasonic scaling and polishing to remove tartar, brighten your smile, and protect gum health.',
  },
  {
    icon: '💎',
    title: 'Front Teeth Restoration & Cosmetic Fixes',
    desc: 'Chips, cracks, gaps, and discoloration — restored beautifully with bonding and veneers that look completely natural.',
  },
  {
    icon: '🩺',
    title: 'General Checkups & Consultation',
    desc: 'Comprehensive oral exams with honest, pressure-free advice. We only recommend what you truly need.',
  },
]

export default function Services() {
  return (
    <section id="services" className="py-20 sm:py-28 bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <FadeUp className="text-center mb-14">
          <p className="text-[#0EA5A4] font-semibold text-sm uppercase tracking-widest mb-3">
            What We Offer
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold text-[#1E293B] mb-4">
            Treatments Using the Latest Technology
          </h2>
          <p className="text-slate-500 max-w-xl mx-auto text-base sm:text-lg leading-relaxed">
            Every procedure is performed with modern equipment, a gentle hand, and a clear explanation — so you always feel informed and at ease.
          </p>
        </FadeUp>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {services.map((s, i) => (
            <FadeUp key={s.title} delay={i * 0.07}>
              <div className="group h-full bg-[#FAFAFA] hover:bg-gradient-to-br hover:from-[#0EA5A4]/5 hover:to-[#0F766E]/5 border border-slate-100 hover:border-[#0EA5A4]/20 rounded-2xl p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg cursor-default">
                <div className="w-12 h-12 rounded-xl bg-[#0EA5A4]/10 flex items-center justify-center mb-4 text-2xl group-hover:bg-[#0EA5A4]/15 transition-colors">
                  {s.icon}
                </div>
                <h3 className="font-bold text-[#1E293B] text-base mb-2">{s.title}</h3>
                <p className="text-slate-500 text-sm leading-relaxed">{s.desc}</p>
              </div>
            </FadeUp>
          ))}
        </div>
      </div>
    </section>
  )
}
