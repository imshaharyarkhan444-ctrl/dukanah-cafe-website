import { useState } from "react";
import PageHero from "../components/PageHero";

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSent(true);
    setForm({ name: "", email: "", subject: "", message: "" });
    setTimeout(() => setSent(false), 5000);
  };

  return (
    <>
      <PageHero
        title="Contact Us"
        arabicTitle="تواصل معنا"
        subtitle="We'd love to hear from you. Reach out for reservations, inquiries, or just to say marhaba."
        image="/images/dukanah/dukanah-17.webp"
      />

      <section className="py-16 sm:py-20 bg-brand-cream-soft">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Quick buttons */}
          <div className="grid sm:grid-cols-3 gap-4 mb-12 max-w-4xl mx-auto">
            <a href="tel:+96899000204" className="group bg-white rounded-2xl p-6 border border-brand-beige hover:border-brand-gold card-hover text-center">
              <div className="w-14 h-14 mx-auto mb-3 rounded-full bg-brand-gold/15 flex items-center justify-center group-hover:bg-brand-gold/25 transition-colors">
                <svg className="w-6 h-6 text-brand-gold" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M3 5a2 2 0 012-2h2.28a2 2 0 011.94 1.515l.7 2.811a2 2 0 01-.45 1.95L8.09 10.91a16 16 0 006 6l1.634-1.38a2 2 0 011.95-.45l2.811.7A2 2 0 0121 17.72V20a2 2 0 01-2 2h-1C9.716 22 2 14.284 2 5V4z" />
                </svg>
              </div>
              <h3 className="font-display text-lg font-semibold text-brand-brown-900">Call Now</h3>
              <p className="text-sm text-brand-brown-700/75 mt-1">+968 9900 0204</p>
            </a>
            <a href="https://maps.google.com/?q=H9JX+5M+Muscat+Oman" target="_blank" rel="noreferrer" className="group bg-white rounded-2xl p-6 border border-brand-beige hover:border-brand-gold card-hover text-center">
              <div className="w-14 h-14 mx-auto mb-3 rounded-full bg-brand-gold/15 flex items-center justify-center group-hover:bg-brand-gold/25 transition-colors">
                <svg className="w-6 h-6 text-brand-gold" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a2 2 0 01-2.827 0L6.343 16.657A8 8 0 1117.657 16.657z" />
                  <path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
              </div>
              <h3 className="font-display text-lg font-semibold text-brand-brown-900">Get Directions</h3>
              <p className="text-sm text-brand-brown-700/75 mt-1">H9JX+5M Muscat, Oman</p>
            </a>
            <a href="https://talabat.com" target="_blank" rel="noreferrer" className="group bg-white rounded-2xl p-6 border border-brand-beige hover:border-brand-gold card-hover text-center">
              <div className="w-14 h-14 mx-auto mb-3 rounded-full bg-brand-gold/15 flex items-center justify-center group-hover:bg-brand-gold/25 transition-colors">
                <svg className="w-6 h-6 text-brand-gold" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M7 4h10l2 4v12a2 2 0 01-2 2H7a2 2 0 01-2-2V8l2-4zm5 7a3 3 0 003-3h-2a1 1 0 11-2 0H9a3 3 0 003 3z" />
                </svg>
              </div>
              <h3 className="font-display text-lg font-semibold text-brand-brown-900">Order Online</h3>
              <p className="text-sm text-brand-brown-700/75 mt-1">via Talabat</p>
            </a>
          </div>

          <div className="grid lg:grid-cols-2 gap-8">
            {/* Info */}
            <div className="space-y-6">
              <div className="bg-white rounded-2xl p-6 border border-brand-beige">
                <h2 className="font-display text-2xl font-bold text-brand-brown-900 mb-5">Contact Information</h2>
                <div className="space-y-4">
                  <div className="flex gap-4">
                    <div className="w-10 h-10 rounded-full bg-brand-gold/15 flex items-center justify-center shrink-0">
                      <svg className="w-5 h-5 text-brand-gold" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a2 2 0 01-2.827 0L6.343 16.657A8 8 0 1117.657 16.657z" />
                        <path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                      </svg>
                    </div>
                    <div>
                      <p className="font-semibold text-brand-brown-900">Address</p>
                      <p className="text-sm text-brand-brown-700/80">H9JX+5M Muscat, Oman</p>
                      <p className="text-sm text-brand-brown-700/80">City: Muscat, Oman</p>
                    </div>
                  </div>
                  <div className="flex gap-4">
                    <div className="w-10 h-10 rounded-full bg-brand-gold/15 flex items-center justify-center shrink-0">
                      <svg className="w-5 h-5 text-brand-gold" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M3 5a2 2 0 012-2h2.28a2 2 0 011.94 1.515l.7 2.811a2 2 0 01-.45 1.95L8.09 10.91a16 16 0 006 6l1.634-1.38a2 2 0 011.95-.45l2.811.7A2 2 0 0121 17.72V20a2 2 0 01-2 2h-1C9.716 22 2 14.284 2 5V4z" />
                      </svg>
                    </div>
                    <div>
                      <p className="font-semibold text-brand-brown-900">Phone</p>
                      <a href="tel:+96899000204" className="text-sm text-brand-brown-700/80 hover:text-brand-gold">+968 9900 0204</a>
                    </div>
                  </div>
                  <div className="flex gap-4">
                    <div className="w-10 h-10 rounded-full bg-brand-gold/15 flex items-center justify-center shrink-0">
                      <svg className="w-5 h-5 text-brand-gold" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M12 2.16c3.2 0 3.58 0 4.85.07 3.25.15 4.77 1.69 4.92 4.92.06 1.27.07 1.65.07 4.85s0 3.58-.07 4.85c-.15 3.23-1.66 4.77-4.92 4.92-1.27.06-1.64.07-4.85.07s-3.58 0-4.85-.07c-3.26-.15-4.77-1.7-4.92-4.92-.06-1.27-.07-1.64-.07-4.85s0-3.58.07-4.85C2.38 3.92 3.9 2.38 7.15 2.23 8.42 2.18 8.8 2.16 12 2.16zM12 8a4 4 0 100 8 4 4 0 000-8zm6.4-.2a1 1 0 11-2 0 1 1 0 012 0z" />
                      </svg>
                    </div>
                    <div>
                      <p className="font-semibold text-brand-brown-900">Social</p>
                      <a href="https://instagram.com" target="_blank" rel="noreferrer" className="text-sm text-brand-brown-700/80 hover:text-brand-gold">Follow on Instagram</a>
                    </div>
                  </div>
                  <div className="flex gap-4">
                    <div className="w-10 h-10 rounded-full bg-green-100 flex items-center justify-center shrink-0">
                      <span className="w-2.5 h-2.5 rounded-full bg-green-500 animate-shimmer" />
                    </div>
                    <div>
                      <p className="font-semibold text-brand-brown-900">Currently Open</p>
                      <p className="text-sm text-brand-brown-700/80">Daily • 7:00 AM – 1:00 AM</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Map placeholder */}
              <div className="bg-white rounded-2xl overflow-hidden border border-brand-beige shadow-sm">
                <div className="relative h-72 bg-gradient-to-br from-brand-beige to-brand-cream flex items-center justify-center">
                  <div className="text-center px-4">
                    <div className="w-14 h-14 mx-auto mb-3 rounded-full bg-brand-gold flex items-center justify-center">
                      <svg className="w-7 h-7 text-brand-brown-900" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a2 2 0 01-2.827 0L6.343 16.657A8 8 0 1117.657 16.657z" />
                        <path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                      </svg>
                    </div>
                    <p className="font-display text-lg text-brand-brown-900 font-semibold">Find Us in Muscat</p>
                    <p className="text-sm text-brand-brown-700/75 mb-4">H9JX+5M Muscat, Oman</p>
                    <a href="https://maps.google.com/?q=H9JX+5M+Muscat+Oman" target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-brand-brown-900 text-brand-cream text-sm font-semibold hover:bg-brand-brown-800 btn-lift">
                      Open in Google Maps
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Contact form */}
            <div className="bg-white rounded-2xl p-6 sm:p-8 border border-brand-beige shadow-sm h-fit">
              <h2 className="font-display text-2xl font-bold text-brand-brown-900 mb-1">Send us a Message</h2>
              <p className="text-sm text-brand-brown-700/70 mb-6">We'll respond within 24 hours.</p>
              {sent && (
                <div className="bg-green-50 border border-green-200 text-green-800 text-sm rounded-lg p-3 mb-4 text-center">
                  ✓ Message sent! We'll be in touch soon.
                </div>
              )}
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-brand-brown-900 mb-1.5">Name *</label>
                  <input type="text" required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-lg border border-brand-beige bg-brand-cream-soft focus:border-brand-gold focus:outline-none focus:ring-2 focus:ring-brand-gold/30" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-brand-brown-900 mb-1.5">Email *</label>
                  <input type="email" required value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-lg border border-brand-beige bg-brand-cream-soft focus:border-brand-gold focus:outline-none focus:ring-2 focus:ring-brand-gold/30" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-brand-brown-900 mb-1.5">Subject</label>
                  <input type="text" value={form.subject} onChange={(e) => setForm({ ...form, subject: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-lg border border-brand-beige bg-brand-cream-soft focus:border-brand-gold focus:outline-none focus:ring-2 focus:ring-brand-gold/30" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-brand-brown-900 mb-1.5">Message *</label>
                  <textarea rows={5} required value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-lg border border-brand-beige bg-brand-cream-soft focus:border-brand-gold focus:outline-none focus:ring-2 focus:ring-brand-gold/30 resize-none" />
                </div>
                <button type="submit"
                  className="w-full px-6 py-3.5 rounded-full bg-brand-brown-900 text-brand-cream font-semibold hover:bg-brand-brown-800 btn-lift">
                  Send Message
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
