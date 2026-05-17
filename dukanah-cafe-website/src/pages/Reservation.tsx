import { useState } from "react";
import PageHero from "../components/PageHero";

export default function Reservation() {
  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    date: "",
    time: "",
    guests: "2",
    request: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const today = new Date().toISOString().split("T")[0];

  return (
    <>
      <PageHero
        title="Reserve Your Table"
        arabicTitle="احجز طاولتك"
        subtitle="Join us for an authentic Omani dining experience. Brunch and lunch reservations are highly recommended."
        image="/images/dukanah/dukanah-08.webp"
      />

      <section className="py-16 sm:py-20 bg-brand-cream-soft">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-5 gap-8">
          {/* Info */}
          <div className="lg:col-span-2">
            <div className="bg-gradient-to-br from-brand-brown-900 to-brand-brown-800 text-brand-cream rounded-3xl p-8 h-full">
              <p className="font-arabic text-brand-gold text-lg mb-2">الحجز</p>
              <h2 className="font-display text-3xl font-bold mb-4">Book Your Experience</h2>
              <p className="text-brand-cream/85 leading-relaxed mb-6">
                Reserve ahead to ensure the perfect table for your brunch, lunch, dinner, or
                special gathering. Our team will confirm your reservation by phone or email.
              </p>
              <div className="space-y-4 text-sm">
                <div className="flex gap-3">
                  <svg className="w-5 h-5 text-brand-gold shrink-0 mt-0.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  <div>
                    <p className="font-semibold text-brand-cream">Opening Hours</p>
                    <p className="text-brand-cream/75">Daily 7:00 AM – 1:00 AM</p>
                  </div>
                </div>
                <div className="flex gap-3">
                  <svg className="w-5 h-5 text-brand-gold shrink-0 mt-0.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M3 5a2 2 0 012-2h2.28a2 2 0 011.94 1.515l.7 2.811a2 2 0 01-.45 1.95L8.09 10.91a16 16 0 006 6l1.634-1.38a2 2 0 011.95-.45l2.811.7A2 2 0 0121 17.72V20a2 2 0 01-2 2h-1C9.716 22 2 14.284 2 5V4z" />
                  </svg>
                  <div>
                    <p className="font-semibold text-brand-cream">Call Us</p>
                    <a href="tel:+96899000204" className="text-brand-cream/75 hover:text-brand-gold">+968 9900 0204</a>
                  </div>
                </div>
                <div className="flex gap-3">
                  <svg className="w-5 h-5 text-brand-gold shrink-0 mt-0.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a2 2 0 01-2.827 0L6.343 16.657A8 8 0 1117.657 16.657z" />
                    <path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                  <div>
                    <p className="font-semibold text-brand-cream">Location</p>
                    <p className="text-brand-cream/75">H9JX+5M Muscat, Oman</p>
                  </div>
                </div>
              </div>

              <div className="mt-8 pt-6 border-t border-brand-brown-700">
                <p className="text-xs text-brand-cream/70 leading-relaxed">
                  For groups of 10+ or special events, please call us directly.
                  <br /><br />
                  <span className="text-brand-gold font-medium">Note:</span> Brunch and lunch
                  reservations are highly recommended.
                </p>
              </div>
            </div>
          </div>

          {/* Form */}
          <div className="lg:col-span-3">
            <div className="bg-white rounded-3xl p-6 sm:p-8 border border-brand-beige shadow-sm">
              {submitted ? (
                <div className="text-center py-10">
                  <div className="w-20 h-20 mx-auto mb-5 rounded-full bg-green-100 flex items-center justify-center">
                    <svg className="w-10 h-10 text-green-600" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <h3 className="font-display text-2xl text-brand-brown-900 font-bold mb-2">
                    Reservation Received!
                  </h3>
                  <p className="text-brand-brown-700/80 mb-6 max-w-md mx-auto">
                    Thank you, <span className="font-semibold">{form.name}</span>. We'll confirm
                    your table for {form.guests} guest(s) on {form.date} at {form.time} shortly.
                  </p>
                  <button
                    onClick={() => { setSubmitted(false); setForm({ name: "", phone: "", email: "", date: "", time: "", guests: "2", request: "" }); }}
                    className="px-6 py-2.5 rounded-full bg-brand-brown-900 text-brand-cream font-semibold hover:bg-brand-brown-800 btn-lift"
                  >
                    Make Another Reservation
                  </button>
                </div>
              ) : (
                <>
                  <h2 className="font-display text-2xl sm:text-3xl text-brand-brown-900 font-bold mb-2">
                    Reservation Form
                  </h2>
                  <p className="text-brand-brown-700/75 mb-6">
                    Fill in the details and we'll hold your table.
                  </p>
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="grid sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-brand-brown-900 mb-1.5">Full Name *</label>
                        <input type="text" required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })}
                          className="w-full px-4 py-2.5 rounded-lg border border-brand-beige bg-brand-cream-soft focus:border-brand-gold focus:outline-none focus:ring-2 focus:ring-brand-gold/30" />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-brand-brown-900 mb-1.5">Phone Number *</label>
                        <input type="tel" required value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} placeholder="+968 ..."
                          className="w-full px-4 py-2.5 rounded-lg border border-brand-beige bg-brand-cream-soft focus:border-brand-gold focus:outline-none focus:ring-2 focus:ring-brand-gold/30" />
                      </div>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-brand-brown-900 mb-1.5">Email</label>
                      <input type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} placeholder="your@email.com"
                        className="w-full px-4 py-2.5 rounded-lg border border-brand-beige bg-brand-cream-soft focus:border-brand-gold focus:outline-none focus:ring-2 focus:ring-brand-gold/30" />
                    </div>
                    <div className="grid sm:grid-cols-3 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-brand-brown-900 mb-1.5">Date *</label>
                        <input type="date" required min={today} value={form.date} onChange={(e) => setForm({ ...form, date: e.target.value })}
                          className="w-full px-4 py-2.5 rounded-lg border border-brand-beige bg-brand-cream-soft focus:border-brand-gold focus:outline-none focus:ring-2 focus:ring-brand-gold/30" />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-brand-brown-900 mb-1.5">Time *</label>
                        <input type="time" required value={form.time} onChange={(e) => setForm({ ...form, time: e.target.value })}
                          className="w-full px-4 py-2.5 rounded-lg border border-brand-beige bg-brand-cream-soft focus:border-brand-gold focus:outline-none focus:ring-2 focus:ring-brand-gold/30" />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-brand-brown-900 mb-1.5">Guests *</label>
                        <select required value={form.guests} onChange={(e) => setForm({ ...form, guests: e.target.value })}
                          className="w-full px-4 py-2.5 rounded-lg border border-brand-beige bg-brand-cream-soft focus:border-brand-gold focus:outline-none focus:ring-2 focus:ring-brand-gold/30">
                          {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((n) => (
                            <option key={n} value={n}>{n} {n === 1 ? "guest" : "guests"}</option>
                          ))}
                          <option value="10+">10+ (call us)</option>
                        </select>
                      </div>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-brand-brown-900 mb-1.5">Special Request</label>
                      <textarea rows={3} value={form.request} onChange={(e) => setForm({ ...form, request: e.target.value })} placeholder="Allergies, celebrations, seating preference..."
                        className="w-full px-4 py-2.5 rounded-lg border border-brand-beige bg-brand-cream-soft focus:border-brand-gold focus:outline-none focus:ring-2 focus:ring-brand-gold/30 resize-none" />
                    </div>
                    <button type="submit"
                      className="w-full px-6 py-3.5 rounded-full bg-brand-gold text-brand-brown-900 font-semibold hover:bg-brand-gold-bright btn-lift shadow-md text-base">
                      Reserve Your Table
                    </button>
                  </form>
                </>
              )}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
