'use client'

import FadeUp from './FadeUp'

const hours = [
  { day: 'Monday', time: '10:00 AM – 8:30 PM', open: true },
  { day: 'Tuesday', time: '10:00 AM – 8:30 PM', open: true },
  { day: 'Wednesday', time: '10:00 AM – 8:30 PM', open: true },
  { day: 'Thursday', time: '10:00 AM – 8:30 PM', open: true },
  { day: 'Friday', time: '10:00 AM – 8:30 PM', open: true },
  { day: 'Saturday', time: '10:00 AM – 8:30 PM', open: true },
  { day: 'Sunday', time: '10:00 AM – 2:00 PM', open: true },
]

function isOpenNow(): { open: boolean; closes: string } {
  const now = new Date()
  const day = now.getDay()
  const hour = now.getHours()
  const min = now.getMinutes()
  const time = hour * 60 + min

  if (day === 0) {
    // Sunday
    const opensAt = 10 * 60
    const closesAt = 14 * 60
    return { open: time >= opensAt && time < closesAt, closes: '2:00 PM' }
  }
  const opensAt = 10 * 60
  const closesAt = 20 * 60 + 30
  return { open: time >= opensAt && time < closesAt, closes: '8:30 PM' }
}

export default function Location() {
  const status = isOpenNow()
  const todayIndex = new Date().getDay()
  const todayName = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'][todayIndex]

  return (
    <section id="location" className="py-20 sm:py-28 bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <FadeUp className="text-center mb-14">
          <p className="text-[#0EA5A4] font-semibold text-sm uppercase tracking-widest mb-3">
            Find Us
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold text-[#1E293B] mb-4">
            Location & Hours
          </h2>
          <div className="inline-flex items-center gap-2 text-sm font-medium px-3 py-1.5 rounded-full bg-emerald-50 text-emerald-700">
            <span className="w-2 h-2 rounded-full bg-emerald-500" />
            {status.open ? `Open today · Closes ${status.closes}` : 'Closed now — Check hours below'}
          </div>
        </FadeUp>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Map placeholder */}
          <FadeUp>
            <div className="rounded-2xl overflow-hidden border border-slate-100 shadow-sm h-72 sm:h-96">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d124384.10293446641!2d77.54899259726561!3d13.035466899999996!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bae11ba594e004f%3A0x1099eb6182a401c5!2sENAMEL%20DENTAL%20CARE!5e0!3m2!1sen!2sin!4v1781422904307!5m2!1sen!2sin"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Enamel Dental Care location map"
              />
            </div>
          </FadeUp>

          {/* Details */}
          <FadeUp delay={0.15}>
            <div className="space-y-6">
              {/* Address */}
              <div className="flex gap-4">
                <div className="w-10 h-10 rounded-xl bg-[#0EA5A4]/10 text-[#0EA5A4] flex items-center justify-center flex-shrink-0 mt-0.5">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z" />
                  </svg>
                </div>
                <div>
                  <p className="font-semibold text-[#1E293B] text-sm mb-1">Address</p>
                  <p className="text-slate-500 text-sm leading-relaxed">
                    13 Ground Floor, Halehalli Road,<br />
                    Near LVS Gardenia Apartment,<br />
                    Maragondanahalli Main Rd, TC Palya,<br />
                    Halehalli, Karnataka 560036
                  </p>
                  <a
                    href="https://maps.google.com/maps?q=Enamel+Dental+Care+TC+Palya+Bengaluru"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-block mt-2 text-[#0EA5A4] text-xs font-semibold hover:underline"
                  >
                    Get Directions →
                  </a>
                </div>
              </div>

              {/* Phone */}
              <div className="flex gap-4">
                <div className="w-10 h-10 rounded-xl bg-[#0EA5A4]/10 text-[#0EA5A4] flex items-center justify-center flex-shrink-0">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 9.81a19.79 19.79 0 01-3.07-8.68A2 2 0 012 .89h3a2 2 0 012 1.72 12.84 12.84 0 00.7 2.81 2 2 0 01-.45 2.11L6.09 8.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45 12.84 12.84 0 002.81.7A2 2 0 0122 16.92z" />
                  </svg>
                </div>
                <div>
                  <p className="font-semibold text-[#1E293B] text-sm mb-1">Phone</p>
                  <a href="tel:+918618130528" className="text-[#0EA5A4] font-medium text-sm hover:underline">
                    +91 86181 30528
                  </a>
                  <p className="text-slate-400 text-xs mt-0.5">Appointments recommended</p>
                </div>
              </div>

              {/* Hours */}
              <div className="flex gap-4">
                <div className="w-10 h-10 rounded-xl bg-[#0EA5A4]/10 text-[#0EA5A4] flex items-center justify-center flex-shrink-0 mt-0.5">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <circle cx="12" cy="12" r="10" />
                    <polyline points="12 6 12 12 16 14" />
                  </svg>
                </div>
                <div className="flex-1">
                  <p className="font-semibold text-[#1E293B] text-sm mb-3">Hours</p>
                  <div className="space-y-1.5">
                    {hours.map((h) => (
                      <div
                        key={h.day}
                        className={`flex justify-between text-sm ${h.day === todayName ? 'font-semibold text-[#0EA5A4]' : 'text-slate-500'}`}
                      >
                        <span>{h.day}</span>
                        <span>{h.time}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Payment */}
              <div className="flex gap-4 items-start">
                <div className="w-10 h-10 rounded-xl bg-[#0EA5A4]/10 text-[#0EA5A4] flex items-center justify-center flex-shrink-0">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="1" y="4" width="22" height="16" rx="2" ry="2" />
                    <line x1="1" y1="10" x2="23" y2="10" />
                  </svg>
                </div>
                <div>
                  <p className="font-semibold text-[#1E293B] text-sm mb-1">Payment Accepted</p>
                  <div className="flex flex-wrap gap-2 mt-1">
                    {['Google Pay', 'NFC / Tap', 'Credit Card', 'Debit Card', 'Cash'].map((p) => (
                      <span key={p} className="text-xs bg-slate-100 text-slate-600 px-2.5 py-1 rounded-lg font-medium">
                        {p}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </FadeUp>
        </div>
      </div>
    </section>
  )
}
