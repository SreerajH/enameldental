'use client'

import Image from 'next/image'
import FadeUp from './FadeUp'

export default function AboutDoctor() {
  return (
    <section id="about" className="py-20 sm:py-28 bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="grid md:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Photo placeholder */}
          <FadeUp>
            <div className="relative">
              <div className="relative aspect-[3/4] max-w-sm mx-auto md:mx-0 rounded-3xl overflow-hidden bg-gradient-to-br from-[#0EA5A4]/15 to-[#0F766E]/10 border border-[#0EA5A4]/15">
                <Image
                  src="/images/AboutDoctor.png"
                  alt="Dr. Sruthi, lead dentist at Enamel Dental Care"
                  fill
                  sizes="(max-width: 768px) 100vw, 400px"
                  className="object-cover"
                />
              </div>

              {/* Credential badge */}
              <div className="absolute -bottom-4 -right-2 sm:right-4 bg-white border border-slate-100 shadow-lg rounded-2xl px-4 py-3 flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-[#0EA5A4]/10 flex items-center justify-center text-xl">
                  🏆
                </div>
                <div>
                  <p className="text-xs text-slate-500">Patient Trust</p>
                  <p className="font-bold text-slate-800 text-sm">276+ Reviews</p>
                </div>
              </div>
            </div>
          </FadeUp>

          {/* Content */}
          <FadeUp delay={0.15}>
            <p className="text-[#0EA5A4] font-semibold text-sm uppercase tracking-widest mb-3">
              Meet Your Dentist
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold text-[#1E293B] mb-5">
              Dr. Sruthi
            </h2>
            <div className="w-12 h-1 rounded-full bg-[#0EA5A4] mb-6" />

            <div className="space-y-4 text-slate-600 text-base leading-relaxed">
              <p>
                Dr. Sruthi is the heart of Enamel Dental Care — a dentist whose patients don't
                just come back, they send their families too. Known for an exceptionally gentle
                touch and a calm, reassuring manner, she's built one of the most trusted dental
                practices in TC Palya from the ground up.
              </p>
              <p>
                What sets Dr. Sruthi apart isn't just clinical skill — it's her commitment to
                honesty. She takes the time to explain every procedure clearly, recommends only
                what is genuinely necessary, and ensures every patient leaves feeling informed
                and respected.
              </p>
              <p>
                With experience across the full spectrum of general and cosmetic dentistry, and
                access to the latest dental technology, Dr. Sruthi delivers results that are both
                clinically excellent and completely comfortable.
              </p>
            </div>

            <div className="mt-8 flex flex-wrap gap-3">
              {['Gentle Technique', 'Painless RCT', 'Patient-First', 'Modern Equipment'].map((tag) => (
                <span
                  key={tag}
                  className="text-xs font-semibold text-[#0F766E] bg-[#0EA5A4]/10 px-3 py-1.5 rounded-full"
                >
                  {tag}
                </span>
              ))}
            </div>

            <div className="mt-8">
              <a
                href="https://wa.me/918618130528"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-[#0EA5A4] hover:bg-[#0F766E] text-white font-semibold px-6 py-3.5 rounded-xl transition-all duration-200 hover:shadow-md hover:-translate-y-0.5"
              >
                Book a Consultation
              </a>
            </div>
          </FadeUp>
        </div>
      </div>
    </section>
  )
}
