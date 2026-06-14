'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import FadeUp from './FadeUp'

const reviews = [
  {
    name: 'Priya M.',
    rating: 5,
    text: 'The doctor explained the procedure step-by-step, using advanced tools for a completely painless treatment. I was terrified of dentists before — now I actually don\'t mind coming in.',
    date: 'Google Review',
  },
  {
    name: 'Rohan S.',
    rating: 5,
    text: 'She only recommended the necessary treatment — truly ethical, patient-first care. I went in expecting to be told I needed 3 things done. She did just one, and I felt amazing about the honesty.',
    date: 'Google Review',
  },
  {
    name: 'Kavitha R.',
    rating: 5,
    text: 'Very clean and well-maintained clinic. Staff is polite, the treatment was painless and affordable. Dr. Sruthi is brilliant — gentle, thorough, and makes you feel completely at ease.',
    date: 'Google Review',
  },
  {
    name: 'Anil K.',
    rating: 5,
    text: 'Had my wisdom tooth removed here. I was dreading it for months. The entire procedure was smooth, virtually painless, and Dr. Sruthi kept me calm the whole time. Couldn\'t believe it was over so fast.',
    date: 'Google Review',
  },
]

function Stars({ count }: { count: number }) {
  return (
    <div className="flex gap-0.5">
      {Array.from({ length: count }).map((_, i) => (
        <svg key={i} width="16" height="16" viewBox="0 0 24 24" fill="#fbbf24" className="flex-shrink-0">
          <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
        </svg>
      ))}
    </div>
  )
}

export default function Reviews() {
  const [active, setActive] = useState(0)

  return (
    <section id="reviews" className="py-20 sm:py-28 bg-[#FAFAFA]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <FadeUp className="text-center mb-14">
          <p className="text-[#0EA5A4] font-semibold text-sm uppercase tracking-widest mb-3">
            Patient Stories
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold text-[#1E293B] mb-4">
            What 276+ Patients Are Saying
          </h2>
          <div className="flex items-center justify-center gap-2 text-slate-500 text-sm">
            <Stars count={5} />
            <span className="font-semibold text-[#1E293B]">4.9</span>
            <span>average · 276+ reviews on Google</span>
          </div>
        </FadeUp>

        {/* Desktop grid */}
        <div className="hidden md:grid md:grid-cols-2 gap-5">
          {reviews.map((r, i) => (
            <FadeUp key={r.name} delay={i * 0.08}>
              <div className="bg-white border border-slate-100 rounded-2xl p-6 hover:shadow-md transition-shadow h-full flex flex-col">
                <Stars count={r.rating} />
                <p className="mt-4 text-slate-700 leading-relaxed flex-1 text-sm sm:text-base">
                  "{r.text}"
                </p>
                <div className="mt-5 pt-4 border-t border-slate-100 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-[#0EA5A4]/15 flex items-center justify-center text-[#0F766E] font-bold text-sm">
                      {r.name[0]}
                    </div>
                    <span className="font-semibold text-slate-800 text-sm">{r.name}</span>
                  </div>
                  <span className="text-xs text-slate-400">{r.date}</span>
                </div>
              </div>
            </FadeUp>
          ))}
        </div>

        {/* Mobile carousel */}
        <div className="md:hidden">
          <div className="relative overflow-hidden rounded-2xl">
            <AnimatePresence mode="wait">
              <motion.div
                key={active}
                initial={{ opacity: 0, x: 30 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -30 }}
                transition={{ duration: 0.35 }}
                className="bg-white border border-slate-100 rounded-2xl p-6"
              >
                <Stars count={reviews[active].rating} />
                <p className="mt-4 text-slate-700 leading-relaxed text-sm">
                  "{reviews[active].text}"
                </p>
                <div className="mt-5 pt-4 border-t border-slate-100 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-[#0EA5A4]/15 flex items-center justify-center text-[#0F766E] font-bold text-sm">
                      {reviews[active].name[0]}
                    </div>
                    <span className="font-semibold text-slate-800 text-sm">{reviews[active].name}</span>
                  </div>
                  <span className="text-xs text-slate-400">{reviews[active].date}</span>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Dots */}
          <div className="flex justify-center gap-2 mt-5">
            {reviews.map((_, i) => (
              <button
                key={i}
                onClick={() => setActive(i)}
                className={`w-2 h-2 rounded-full transition-all ${i === active ? 'w-6 bg-[#0EA5A4]' : 'bg-slate-300'}`}
                aria-label={`Review ${i + 1}`}
              />
            ))}
          </div>
        </div>

        {/* CTA */}
        <FadeUp delay={0.3} className="text-center mt-12">
          <a
            href="https://maps.google.com/?cid=enamel-dental-care-tc-palya"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 border-2 border-[#0EA5A4] text-[#0EA5A4] hover:bg-[#0EA5A4] hover:text-white font-semibold px-6 py-3 rounded-xl transition-all duration-200"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z" />
            </svg>
            See all 276 reviews on Google
          </a>
        </FadeUp>
      </div>
    </section>
  )
}
