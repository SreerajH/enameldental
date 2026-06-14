'use client'

import FadeUp from './FadeUp'

const features = [
  {
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M20.84 4.61a5.5 5.5 0 00-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 00-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 000-7.78z" />
      </svg>
    ),
    title: 'Truly Painless Treatment',
    desc: 'Advanced rotary equipment and a gentle, patient technique ensure you feel nothing but calm. Even root canals are a comfortable experience here.',
  },
  {
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M9 12l2 2 4-4" />
        <circle cx="12" cy="12" r="10" />
      </svg>
    ),
    title: 'Honest, Ethical Advice',
    desc: 'We only recommend what you truly need. No unnecessary procedures, no upselling. Our reputation is built on trust — and patients notice.',
  },
  {
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="10" />
        <line x1="12" y1="8" x2="12" y2="12" />
        <line x1="12" y1="16" x2="12.01" y2="16" />
      </svg>
    ),
    title: 'Clear Step-by-Step Explanations',
    desc: 'Before we start anything, we walk you through exactly what we\'re doing and why. You always know what\'s happening — no surprises.',
  },
  {
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z" />
        <polyline points="9 22 9 12 15 12 15 22" />
      </svg>
    ),
    title: 'Clean, Modern, Well-Maintained Clinic',
    desc: 'A spotless, well-organized space with latest dental machinery. Patients consistently comment on the clinic\'s hygiene and welcoming atmosphere.',
  },
  {
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2" />
        <circle cx="9" cy="7" r="4" />
        <path d="M23 21v-2a4 4 0 00-3-3.87" />
        <path d="M16 3.13a4 4 0 010 7.75" />
      </svg>
    ),
    title: 'Women-Owned & Patient-First',
    desc: 'Led by Dr. Sruthi, this is a clinic where patients are people, not procedures. Particularly known for making anxious patients feel safe and comfortable.',
  },
]

export default function WhyUs() {
  return (
    <section id="why-us" className="py-20 sm:py-28 bg-gradient-to-br from-[#f0fdfc] via-[#FAFAFA] to-[#f8fafc]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <FadeUp className="text-center mb-14">
          <p className="text-[#0EA5A4] font-semibold text-sm uppercase tracking-widest mb-3">
            Why Patients Choose Us
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold text-[#1E293B] mb-4">
            Dental Care That Actually Puts You First
          </h2>
          <p className="text-slate-500 max-w-xl mx-auto text-base sm:text-lg leading-relaxed">
            These aren't just words — they're what our 276+ reviewers describe in their own words.
          </p>
        </FadeUp>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((f, i) => (
            <FadeUp key={f.title} delay={i * 0.08}>
              <div className="bg-white border border-slate-100 rounded-2xl p-6 hover:shadow-md hover:-translate-y-0.5 transition-all duration-300 h-full">
                <div className="w-11 h-11 rounded-xl bg-[#0EA5A4]/10 text-[#0EA5A4] flex items-center justify-center mb-4">
                  {f.icon}
                </div>
                <h3 className="font-bold text-[#1E293B] text-base mb-2">{f.title}</h3>
                <p className="text-slate-500 text-sm leading-relaxed">{f.desc}</p>
              </div>
            </FadeUp>
          ))}

          {/* Highlight card */}
          <FadeUp delay={features.length * 0.08}>
            <div className="bg-gradient-to-br from-[#0EA5A4] to-[#0F766E] rounded-2xl p-6 text-white flex flex-col justify-between h-full">
              <div>
                <div className="text-4xl font-extrabold mb-1">4.9★</div>
                <p className="text-teal-100 text-sm mb-4">Average Google Rating</p>
                <p className="text-white/90 text-sm leading-relaxed">
                  "She only recommended the necessary treatment. Truly ethical care. I've already recommended her to my whole family."
                </p>
              </div>
              <div className="mt-6 pt-4 border-t border-white/20">
                <p className="text-teal-100 text-xs font-medium">— A patient review</p>
              </div>
            </div>
          </FadeUp>
        </div>
      </div>
    </section>
  )
}
