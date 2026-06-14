const quickLinks = [
  { label: 'Home', href: '#home' },
  { label: 'Services', href: '#services' },
  { label: 'Why Choose Us', href: '#why-us' },
  { label: 'About Dr. Sruthi', href: '#about' },
  { label: 'Reviews', href: '#reviews' },
  { label: 'Location', href: '#location' },
  { label: 'Book Appointment', href: '#contact' },
]

export default function Footer() {
  return (
    <footer className="bg-[#1E293B] text-slate-300">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-14">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          {/* Brand */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-full bg-[#0EA5A4] flex items-center justify-center flex-shrink-0">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="white">
                  <path d="M12 2C8.5 2 6 5 6 8c0 2 .5 3.5 1.5 5L12 22l4.5-9C17.5 11.5 18 10 18 8c0-3-2.5-6-6-6z" opacity="0.9" />
                </svg>
              </div>
              <span className="font-semibold text-white text-sm">
                Enamel <span className="text-[#0EA5A4]">Dental Care</span>
              </span>
            </div>
            <p className="text-slate-400 text-sm leading-relaxed max-w-xs mb-5">
              Gentle, honest dental care for the whole family in TC Palya, Bengaluru.
              Because healthy teeth shouldn't hurt — financially or physically.
            </p>
            <div className="flex items-center gap-3">
              <a
                href="https://wa.me/918618130528"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full bg-white/10 hover:bg-[#0EA5A4] flex items-center justify-center transition-colors"
                aria-label="WhatsApp"
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z" />
                  <path d="M12 0C5.373 0 0 5.373 0 12c0 2.123.554 4.117 1.523 5.845L0 24l6.338-1.491A11.934 11.934 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 21.818a9.818 9.818 0 01-5.032-1.386l-.361-.214-3.737.879.938-3.628-.235-.373A9.818 9.818 0 1112 21.818z" />
                </svg>
              </a>
              <a
                href="tel:+918618130528"
                className="w-9 h-9 rounded-full bg-white/10 hover:bg-[#0EA5A4] flex items-center justify-center transition-colors"
                aria-label="Call"
              >
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 9.81a19.79 19.79 0 01-3.07-8.68A2 2 0 012 .89h3a2 2 0 012 1.72 12.84 12.84 0 00.7 2.81 2 2 0 01-.45 2.11L6.09 8.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45 12.84 12.84 0 002.81.7A2 2 0 0122 16.92z" />
                </svg>
              </a>
            </div>
          </div>

          {/* Quick links */}
          <div>
            <h3 className="font-semibold text-white text-sm mb-4">Quick Links</h3>
            <ul className="space-y-2.5">
              {quickLinks.map((l) => (
                <li key={l.href}>
                  <a href={l.href} className="text-slate-400 hover:text-[#0EA5A4] text-sm transition-colors">
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact info */}
          <div>
            <h3 className="font-semibold text-white text-sm mb-4">Contact</h3>
            <ul className="space-y-3 text-sm text-slate-400">
              <li className="leading-relaxed">
                13 Ground Floor, Halehalli Road,<br />
                TC Palya, Bengaluru 560036
              </li>
              <li>
                <a href="tel:+918618130528" className="hover:text-[#0EA5A4] transition-colors">
                  +91 86181 30528
                </a>
              </li>
              <li className="space-y-0.5">
                <p className="text-xs text-slate-500 font-medium uppercase tracking-wider mb-1.5">Hours</p>
                <p>Mon–Sat: 10:00 AM – 8:30 PM</p>
                <p>Sunday: 10:00 AM – 2:00 PM</p>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-500">
          <p>© {new Date().getFullYear()} Enamel Dental Care. All rights reserved.</p>
          <p>Designed with care for a clinic that cares.</p>
        </div>
      </div>
    </footer>
  )
}
