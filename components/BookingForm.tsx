'use client'

import { useState } from 'react'
import FadeUp from './FadeUp'

const services = [
  'Root Canal Treatment',
  'Tooth Extraction / Wisdom Tooth',
  'Dental Filling / Cavity Treatment',
  'Teeth Cleaning & Scaling',
  'Front Teeth / Cosmetic Fix',
  'General Checkup & Consultation',
  'Other',
]

export default function BookingForm() {
  const [form, setForm] = useState({
    name: '',
    phone: '',
    service: '',
    date: '',
  })

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const msg = encodeURIComponent(
      `Hi, I'd like to book an appointment at Enamel Dental Care.\n\n*Name:* ${form.name}\n*Phone:* ${form.phone}\n*Service:* ${form.service}\n*Preferred Date:* ${form.date}\n\nPlease confirm my appointment. Thank you!`
    )
    window.open(`https://wa.me/918618130528?text=${msg}`, '_blank', 'noopener,noreferrer')
  }

  const isValid = form.name.trim() && form.phone.trim() && form.service

  return (
    <section id="contact" className="py-20 sm:py-28 bg-gradient-to-br from-[#f0fdfc] via-[#FAFAFA] to-[#f8fafc]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-start">
          {/* Left — CTA copy */}
          <FadeUp>
            <p className="text-[#0EA5A4] font-semibold text-sm uppercase tracking-widest mb-3">
              Book a Visit
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold text-[#1E293B] mb-5">
              Book Your Visit Today
            </h2>
            <p className="text-slate-500 text-base leading-relaxed mb-8">
              Fill in your details and we'll confirm your appointment directly on WhatsApp.
              No apps to download, no waiting on hold — just a friendly message.
            </p>

            <div className="space-y-4">
              <a
                href="https://wa.me/918618130528"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 bg-white border border-slate-100 hover:border-[#0EA5A4]/30 rounded-2xl p-4 group transition-all hover:shadow-sm"
              >
                <div className="w-11 h-11 rounded-xl bg-green-50 flex items-center justify-center flex-shrink-0">
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="#22c55e">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z" />
                    <path d="M12 0C5.373 0 0 5.373 0 12c0 2.123.554 4.117 1.523 5.845L0 24l6.338-1.491A11.934 11.934 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 21.818a9.818 9.818 0 01-5.032-1.386l-.361-.214-3.737.879.938-3.628-.235-.373A9.818 9.818 0 1112 21.818z" />
                  </svg>
                </div>
                <div>
                  <p className="font-semibold text-slate-800 text-sm">WhatsApp</p>
                  <p className="text-slate-400 text-xs">+91 86181 30528 — fastest reply</p>
                </div>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#0EA5A4" strokeWidth="2" className="ml-auto opacity-0 group-hover:opacity-100 transition-opacity">
                  <path d="M5 12h14M12 5l7 7-7 7" />
                </svg>
              </a>

              <a
                href="tel:+918618130528"
                className="flex items-center gap-4 bg-white border border-slate-100 hover:border-[#0EA5A4]/30 rounded-2xl p-4 group transition-all hover:shadow-sm"
              >
                <div className="w-11 h-11 rounded-xl bg-[#0EA5A4]/10 flex items-center justify-center flex-shrink-0">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#0EA5A4" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 9.81a19.79 19.79 0 01-3.07-8.68A2 2 0 012 .89h3a2 2 0 012 1.72 12.84 12.84 0 00.7 2.81 2 2 0 01-.45 2.11L6.09 8.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45 12.84 12.84 0 002.81.7A2 2 0 0122 16.92z" />
                  </svg>
                </div>
                <div>
                  <p className="font-semibold text-slate-800 text-sm">Call the Clinic</p>
                  <p className="text-slate-400 text-xs">+91 86181 30528</p>
                </div>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#0EA5A4" strokeWidth="2" className="ml-auto opacity-0 group-hover:opacity-100 transition-opacity">
                  <path d="M5 12h14M12 5l7 7-7 7" />
                </svg>
              </a>
            </div>
          </FadeUp>

          {/* Right — Form */}
          <FadeUp delay={0.15}>
            <div className="bg-white rounded-3xl border border-slate-100 shadow-sm p-6 sm:p-8">
              <h3 className="font-bold text-[#1E293B] text-lg mb-6">Send a Booking Request</h3>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-slate-700 mb-1.5">
                    Your Name <span className="text-rose-400">*</span>
                  </label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    required
                    value={form.name}
                    onChange={handleChange}
                    placeholder="e.g. Priya Sharma"
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-[#0EA5A4] focus:ring-2 focus:ring-[#0EA5A4]/20 outline-none text-slate-800 text-sm placeholder-slate-400 transition-all"
                  />
                </div>

                <div>
                  <label htmlFor="phone" className="block text-sm font-medium text-slate-700 mb-1.5">
                    Phone Number <span className="text-rose-400">*</span>
                  </label>
                  <input
                    id="phone"
                    name="phone"
                    type="tel"
                    required
                    value={form.phone}
                    onChange={handleChange}
                    placeholder="e.g. 98765 43210"
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-[#0EA5A4] focus:ring-2 focus:ring-[#0EA5A4]/20 outline-none text-slate-800 text-sm placeholder-slate-400 transition-all"
                  />
                </div>

                <div>
                  <label htmlFor="service" className="block text-sm font-medium text-slate-700 mb-1.5">
                    Service Needed <span className="text-rose-400">*</span>
                  </label>
                  <select
                    id="service"
                    name="service"
                    required
                    value={form.service}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-[#0EA5A4] focus:ring-2 focus:ring-[#0EA5A4]/20 outline-none text-slate-800 text-sm transition-all bg-white appearance-none cursor-pointer"
                  >
                    <option value="">Select a service…</option>
                    {services.map((s) => (
                      <option key={s} value={s}>{s}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor="date" className="block text-sm font-medium text-slate-700 mb-1.5">
                    Preferred Date
                  </label>
                  <input
                    id="date"
                    name="date"
                    type="date"
                    value={form.date}
                    onChange={handleChange}
                    min={new Date().toISOString().split('T')[0]}
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-[#0EA5A4] focus:ring-2 focus:ring-[#0EA5A4]/20 outline-none text-slate-800 text-sm transition-all"
                  />
                </div>

                <button
                  type="submit"
                  disabled={!isValid}
                  className="w-full flex items-center justify-center gap-2 bg-[#0EA5A4] hover:bg-[#0F766E] disabled:bg-slate-200 disabled:text-slate-400 disabled:cursor-not-allowed text-white font-semibold py-4 rounded-xl transition-all duration-200 hover:shadow-lg hover:-translate-y-0.5 mt-2 text-sm"
                >
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z" />
                    <path d="M12 0C5.373 0 0 5.373 0 12c0 2.123.554 4.117 1.523 5.845L0 24l6.338-1.491A11.934 11.934 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 21.818a9.818 9.818 0 01-5.032-1.386l-.361-.214-3.737.879.938-3.628-.235-.373A9.818 9.818 0 1112 21.818z" />
                  </svg>
                  Send via WhatsApp
                </button>

                <p className="text-center text-xs text-slate-400">
                  This opens WhatsApp with your details pre-filled. No backend, no data stored.
                </p>
              </form>
            </div>
          </FadeUp>
        </div>
      </div>
    </section>
  )
}
