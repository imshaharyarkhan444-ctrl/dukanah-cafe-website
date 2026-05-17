import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="bg-brand-brown-900 text-brand-cream/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-11 h-11 rounded-full bg-gradient-to-br from-brand-gold to-brand-gold-dark flex items-center justify-center">
                <svg viewBox="0 0 24 24" className="w-6 h-6 text-brand-brown-900" fill="currentColor">
                  <path d="M12 2L9.5 8.5 3 10l5 4.5L6.5 21 12 17.5 17.5 21 16 14.5 21 10l-6.5-1.5z" />
                </svg>
              </div>
              <div>
                <div className="font-display text-lg text-brand-cream font-semibold">Dukanah Cafe</div>
                <div className="font-arabic text-xs text-brand-gold">مقهى دكانة</div>
              </div>
            </div>
            <p className="text-sm leading-relaxed text-brand-cream/70">
              Authentic Omani heritage, warm hospitality, and traditional flavors served in the heart of Muscat.
            </p>
            <div className="flex gap-3 mt-5">
              <a href="https://instagram.com" target="_blank" rel="noreferrer" aria-label="Instagram" className="w-10 h-10 rounded-full bg-brand-brown-800 hover:bg-brand-gold hover:text-brand-brown-900 flex items-center justify-center transition-colors">
                <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 2.16c3.2 0 3.58 0 4.85.07 3.25.15 4.77 1.69 4.92 4.92.06 1.27.07 1.65.07 4.85s0 3.58-.07 4.85c-.15 3.23-1.66 4.77-4.92 4.92-1.27.06-1.64.07-4.85.07s-3.58 0-4.85-.07c-3.26-.15-4.77-1.7-4.92-4.92-.06-1.27-.07-1.64-.07-4.85s0-3.58.07-4.85C2.38 3.92 3.9 2.38 7.15 2.23 8.42 2.18 8.8 2.16 12 2.16zm0 5.84a4 4 0 100 8 4 4 0 000-8zm6.4-.2a1 1 0 11-2 0 1 1 0 012 0zM12 10a2 2 0 110 4 2 2 0 010-4z"/>
                </svg>
              </a>
              <a href="tel:+96899000204" aria-label="Call" className="w-10 h-10 rounded-full bg-brand-brown-800 hover:bg-brand-gold hover:text-brand-brown-900 flex items-center justify-center transition-colors">
                <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M20 15.5c-1.25 0-2.45-.2-3.57-.57a1 1 0 00-1.02.24l-2.2 2.2a15.05 15.05 0 01-6.59-6.58l2.2-2.21a1 1 0 00.25-1.02A11.36 11.36 0 018.5 4a1 1 0 00-1-1H4a1 1 0 00-1 1 17 17 0 0017 17 1 1 0 001-1v-3.5a1 1 0 00-1-1z"/>
                </svg>
              </a>
              <a href="https://talabat.com" target="_blank" rel="noreferrer" aria-label="Order" className="w-10 h-10 rounded-full bg-brand-brown-800 hover:bg-brand-gold hover:text-brand-brown-900 flex items-center justify-center transition-colors">
                <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M7 4h10l2 4v12a2 2 0 01-2 2H7a2 2 0 01-2-2V8l2-4zm5 7a3 3 0 003-3h-2a1 1 0 11-2 0H9a3 3 0 003 3z"/>
                </svg>
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-display text-brand-cream text-lg mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm">
              {[
                { to: "/about", label: "About Us" },
                { to: "/menu", label: "Our Menu" },
                { to: "/reviews", label: "Reviews" },
                { to: "/gallery", label: "Gallery" },
                { to: "/services", label: "Services" },
                { to: "/reservation", label: "Reservation" },
                { to: "/contact", label: "Contact" },
              ].map((l) => (
                <li key={l.to}>
                  <Link to={l.to} className="hover:text-brand-gold transition-colors">{l.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-display text-brand-cream text-lg mb-4">Contact</h4>
            <ul className="space-y-3 text-sm">
              <li className="flex gap-3">
                <svg className="w-5 h-5 text-brand-gold shrink-0 mt-0.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a2 2 0 01-2.827 0L6.343 16.657A8 8 0 1117.657 16.657z"/>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"/>
                </svg>
                <span>H9JX+5M Muscat, Oman</span>
              </li>
              <li className="flex gap-3">
                <svg className="w-5 h-5 text-brand-gold shrink-0 mt-0.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M3 5a2 2 0 012-2h2.28a2 2 0 011.94 1.515l.7 2.811a2 2 0 01-.45 1.95L8.09 10.91a16 16 0 006 6l1.634-1.38a2 2 0 011.95-.45l2.811.7A2 2 0 0121 17.72V20a2 2 0 01-2 2h-1C9.716 22 2 14.284 2 5V4z"/>
                </svg>
                <a href="tel:+96899000204" className="hover:text-brand-gold transition-colors">+968 9900 0204</a>
              </li>
              <li className="flex gap-3">
                <svg className="w-5 h-5 text-brand-gold shrink-0 mt-0.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"/>
                </svg>
                <span>Open Daily • 7:00 AM – 1:00 AM</span>
              </li>
            </ul>
          </div>

          {/* Newsletter / CTA */}
          <div>
            <h4 className="font-display text-brand-cream text-lg mb-4">Reserve a Table</h4>
            <p className="text-sm text-brand-cream/70 mb-4">
              Brunch & lunch reservations are recommended. Book your authentic Omani dining experience today.
            </p>
            <Link
              to="/reservation"
              className="inline-flex items-center justify-center w-full px-5 py-3 rounded-full bg-brand-gold text-brand-brown-900 font-semibold text-sm hover:bg-brand-gold-bright btn-lift"
            >
              Book Now
            </Link>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-brand-brown-800 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-brand-cream/60">
          <p>© {new Date().getFullYear()} Dukanah Cafe / مقهى دكانة. All rights reserved.</p>
          <p className="font-arabic">صُنع بحبّ في عُمان</p>
        </div>
      </div>
    </footer>
  );
}
