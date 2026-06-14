'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'

export default function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-[100svh] flex items-center bg-gradient-to-br from-[#f0fdfc] via-[#FAFAFA] to-[#f8fafc] overflow-hidden"
    >
      {/* Background decorative blobs */}
      <div className="absolute -top-24 -right-24 w-96 h-96 rounded-full bg-[#0EA5A4]/8 blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 -left-16 w-72 h-72 rounded-full bg-[#0F766E]/6 blur-3xl pointer-events-none" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-24 pt-32 grid md:grid-cols-2 gap-12 items-center w-full">
        {/* Text content */}
        <div>
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="inline-flex items-center gap-2 bg-[#0EA5A4]/10 text-[#0F766E] text-xs sm:text-sm font-semibold px-3 py-1.5 rounded-full mb-6"
          >
            <span className="w-2 h-2 rounded-full bg-[#0EA5A4] animate-pulse" />
            Now accepting new patients
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-3xl sm:text-4xl md:text-5xl font-bold text-[#1E293B] leading-tight mb-5"
          >
            Gentle, Honest{' '}
            <span className="text-[#0EA5A4]">Dental Care</span>{' '}
            in TC Palya
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="text-slate-600 text-base sm:text-lg leading-relaxed mb-8 max-w-lg"
          >
            Painless treatments, transparent advice, and a doctor who only recommends
            what you actually need. Rated{' '}
            <strong className="text-[#1E293B]">4.9★</strong> by{' '}
            <strong className="text-[#1E293B]">276+ happy patients.</strong>
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="flex flex-col sm:flex-row gap-3 mb-10"
          >
            <a
              href="https://wa.me/918618130528"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 bg-[#0EA5A4] hover:bg-[#0F766E] text-white font-semibold px-6 py-4 rounded-xl transition-all duration-200 hover:shadow-lg hover:-translate-y-0.5 text-base"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z" />
                <path d="M12 0C5.373 0 0 5.373 0 12c0 2.123.554 4.117 1.523 5.845L0 24l6.338-1.491A11.934 11.934 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 21.818a9.818 9.818 0 01-5.032-1.386l-.361-.214-3.737.879.938-3.628-.235-.373A9.818 9.818 0 1112 21.818z" />
              </svg>
              Book on WhatsApp
            </a>
            <a
              href="tel:+918618130528"
              className="inline-flex items-center justify-center gap-2 border-2 border-[#0EA5A4] text-[#0EA5A4] hover:bg-[#0EA5A4]/5 font-semibold px-6 py-4 rounded-xl transition-all duration-200 text-base"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 9.81a19.79 19.79 0 01-3.07-8.68A2 2 0 012 .89h3a2 2 0 012 1.72 12.84 12.84 0 00.7 2.81 2 2 0 01-.45 2.11L6.09 8.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45 12.84 12.84 0 002.81.7A2 2 0 0122 16.92z" />
              </svg>
              Call the Clinic
            </a>
          </motion.div>

          {/* Trust strip */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.55 }}
            className="flex flex-wrap items-center gap-4 text-sm text-slate-500"
          >
            <div className="flex items-center gap-1.5">
              <span className="text-amber-400">⭐</span>
              <span className="font-semibold text-slate-700">4.9 Rating</span>
            </div>
            <span className="w-1 h-1 rounded-full bg-slate-300" />
            <span className="font-semibold text-slate-700">276+ Reviews</span>
            <span className="w-1 h-1 rounded-full bg-slate-300" />
            <span className="font-semibold text-slate-700">Women-Owned Clinic</span>
          </motion.div>
        </div>

        {/* Hero visual */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.35 }}
          className="relative hidden md:block"
        >
          <div className="relative rounded-3xl overflow-hidden aspect-[4/5] bg-gradient-to-br from-[#0EA5A4]/20 to-[#0F766E]/10 border border-[#0EA5A4]/15 shadow-2xl">
            <Image
              src="/images/Hero.png"
              alt="Enamel Dental Care clinic exterior in TC Palya, Bengaluru"
              fill
              priority
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover"
            />

            {/* Floating stat cards */}
            <div className="absolute top-6 -left-6 bg-white rounded-2xl shadow-lg px-4 py-3 flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-[#0EA5A4]/10 flex items-center justify-center flex-shrink-0">
                <span className="text-lg">😊</span>
              </div>
              <div>
                <p className="text-xs text-slate-500">Happy Patients</p>
                <p className="font-bold text-slate-800 text-sm">276+</p>
              </div>
            </div>

            <div className="absolute bottom-8 -right-5 bg-white rounded-2xl shadow-lg px-4 py-3 flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-amber-50 flex items-center justify-center flex-shrink-0">
                <span className="text-lg">⭐</span>
              </div>
              <div>
                <p className="text-xs text-slate-500">Google Rating</p>
                <p className="font-bold text-slate-800 text-sm">4.9 / 5</p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
