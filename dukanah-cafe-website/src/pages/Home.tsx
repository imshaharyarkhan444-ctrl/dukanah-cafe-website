import { Link } from "react-router-dom";
import Stars from "../components/Stars";

const highlights = [
  { title: "Great Coffee", desc: "Premium Omani Kahwa & espresso", icon: "☕" },
  { title: "Great Dessert", desc: "Halwa, luqaimat, kunafa & more", icon: "🍰" },
  { title: "Great Tea Selection", desc: "Karak, saffron, mint & specialty teas", icon: "🫖" },
  { title: "Traditional Omani Breakfast", desc: "Authentic flavors, every morning", icon: "🍳" },
  { title: "Karak Cup", desc: "The heart of Omani café culture", icon: "🥛" },
];

export default function Home() {
  return (
    <>
      {/* Hero */}
      <section className="relative min-h-[92vh] w-full overflow-hidden">
        <video
          className="absolute inset-0 w-full h-full object-cover"
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          poster="/images/dukanah/dukanah-17.webp"
          aria-label="Dukanah Cafe dining ambience video"
        >
          <source src="/dukanah-home-video.mp4" type="video/mp4" />
        </video>
        <div className="absolute inset-0 hero-overlay" />
        <div className="relative z-10 min-h-[92vh] flex items-center px-4 sm:px-6 lg:px-8">
          <div className="max-w-7xl mx-auto w-full py-12">
            <div className="max-w-3xl animate-fade-up">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-brand-gold/20 border border-brand-gold/40 text-brand-gold text-xs sm:text-sm font-medium mb-6 backdrop-blur-sm">
                <span className="w-2 h-2 rounded-full bg-brand-gold animate-shimmer" />
                Authentic Omani Heritage • Muscat, Oman
              </div>
              <p className="font-arabic text-brand-gold text-2xl sm:text-3xl mb-4">مقهى دكانة</p>
              <h1 className="font-display text-5xl sm:text-6xl lg:text-7xl text-brand-cream font-bold leading-[1.05] mb-6">
                Dukanah Cafe
                <span className="block text-brand-gold mt-2 text-3xl sm:text-4xl lg:text-5xl font-medium italic">
                  A Taste of True Oman
                </span>
              </h1>
              <p className="text-brand-cream/90 text-lg sm:text-xl leading-relaxed mb-8 max-w-2xl">
                Where warm Omani hospitality meets timeless tradition. Savor authentic breakfast,
                karak tea, Omani coffee, and heritage-inspired dishes in a cozy, historic setting.
              </p>
              <div className="flex flex-wrap gap-3 sm:gap-4">
                <Link to="/menu" className="px-6 sm:px-7 py-3.5 rounded-full bg-brand-gold text-brand-brown-900 font-semibold hover:bg-brand-gold-bright btn-lift shadow-lg text-sm sm:text-base">
                  View Menu
                </Link>
                <Link to="/reservation" className="px-6 sm:px-7 py-3.5 rounded-full bg-transparent border-2 border-brand-cream text-brand-cream font-semibold hover:bg-brand-cream hover:text-brand-brown-900 btn-lift text-sm sm:text-base">
                  Reserve Table
                </Link>
                <a href="https://talabat.com" target="_blank" rel="noreferrer" className="px-6 sm:px-7 py-3.5 rounded-full bg-brand-brown-700/80 border border-brand-cream/30 text-brand-cream font-semibold hover:bg-brand-brown-700 btn-lift backdrop-blur-sm text-sm sm:text-base">
                  Order Now
                </a>
              </div>

              {/* Quick stats */}
              <div className="mt-10 flex flex-wrap gap-6 sm:gap-10">
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <Stars rating={4.2} size="sm" />
                    <span className="text-brand-cream font-bold text-lg">4.2</span>
                  </div>
                  <p className="text-brand-cream/70 text-xs">2,057 reviews</p>
                </div>
                <div className="border-l border-brand-cream/20 pl-6 sm:pl-10">
                  <p className="text-brand-gold font-display text-lg">OMR 2–10</p>
                  <p className="text-brand-cream/70 text-xs">Price Range</p>
                </div>
                <div className="border-l border-brand-cream/20 pl-6 sm:pl-10">
                  <p className="text-brand-cream font-display text-lg">Muscat, Oman</p>
                  <p className="text-brand-cream/70 text-xs">Location</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-10 hidden sm:flex flex-col items-center gap-2 text-brand-cream/60">
          <span className="text-xs tracking-widest uppercase">Scroll</span>
          <div className="w-px h-8 bg-gradient-to-b from-brand-cream/60 to-transparent" />
        </div>
      </section>

      {/* Highlights */}
      <section className="py-20 sm:py-28 bg-brand-cream-soft pattern-bg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <p className="font-arabic text-brand-gold text-xl mb-3">مميزاتنا</p>
            <h2 className="font-display text-4xl sm:text-5xl text-brand-brown-900 font-bold mb-4 gold-underline">
              What We're Known For
            </h2>
            <p className="text-brand-brown-700/80 max-w-2xl mx-auto mt-6">
              Every cup, every plate, every moment at Dukanah is crafted with love for Omani tradition.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5">
            {highlights.map((h, i) => (
              <div
                key={h.title}
                className="group bg-white rounded-2xl p-6 shadow-sm border border-brand-beige card-hover text-center"
                style={{ animationDelay: `${i * 0.1}s` }}
              >
                <div className="w-16 h-16 mx-auto mb-4 rounded-2xl bg-gradient-to-br from-brand-gold/20 to-brand-gold/10 flex items-center justify-center text-3xl group-hover:scale-110 transition-transform">
                  {h.icon}
                </div>
                <h3 className="font-display text-lg text-brand-brown-900 font-semibold mb-2">{h.title}</h3>
                <p className="text-sm text-brand-brown-700/70 leading-relaxed">{h.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Story preview */}
      <section className="py-20 sm:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-2 gap-12 items-center">
          <div className="relative">
            <img
              src="/images/dukanah/dukanah-08.webp"
              alt="Dukanah Cafe interior"
              className="rounded-3xl shadow-2xl w-full h-[480px] object-cover"
              loading="lazy"
            />
            <div className="absolute -bottom-6 -right-6 hidden md:block bg-brand-gold text-brand-brown-900 rounded-2xl p-6 shadow-xl max-w-[200px]">
              <p className="font-display text-3xl font-bold">4.2★</p>
              <p className="text-sm font-medium mt-1">Loved by 2,057+ guests</p>
            </div>
          </div>
          <div>
            <p className="font-arabic text-brand-gold text-xl mb-3">قصتنا</p>
            <h2 className="font-display text-4xl sm:text-5xl text-brand-brown-900 font-bold mb-6 leading-tight">
              A Heritage of Flavor, <br />
              <span className="text-brand-gold italic">A Home of Hospitality</span>
            </h2>
            <p className="text-brand-brown-700/90 leading-relaxed mb-5 text-lg">
              Dukanah Cafe is more than a restaurant — it's a celebration of Omani culture,
              breakfast traditions, karak conversations, and the timeless art of welcoming guests.
            </p>
            <p className="text-brand-brown-700/80 leading-relaxed mb-8">
              From slow-cooked harees to hand-poured kahwa, every dish honors the recipes passed
              through generations. Our heritage-inspired interiors invite you to slow down,
              connect, and savor.
            </p>
            <Link
              to="/about"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-brand-brown-900 text-brand-cream font-semibold hover:bg-brand-brown-800 btn-lift"
            >
              Discover Our Story
              <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </Link>
          </div>
        </div>
      </section>

      {/* Featured dishes */}
      <section className="py-20 sm:py-28 bg-brand-brown-900 text-brand-cream relative overflow-hidden">
        <div className="absolute inset-0 pattern-bg opacity-30" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <p className="font-arabic text-brand-gold text-xl mb-3">من المطبخ</p>
            <h2 className="font-display text-4xl sm:text-5xl font-bold mb-4 gold-underline">
              Signature Experiences
            </h2>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              { img: "/images/dukanah/dukanah-10.webp", title: "Omani Breakfast", desc: "Start your day the traditional way" },
              { img: "/images/dukanah/dukanah-17.webp", title: "Karak & Kahwa", desc: "The soul of every Omani gathering" },
              { img: "/images/dukanah/dukanah-13.webp", title: "Sweet Heritage", desc: "Halwa, luqaimat & more" },
            ].map((d) => (
              <div key={d.title} className="group rounded-3xl overflow-hidden bg-brand-brown-800 card-hover">
                <div className="h-64 overflow-hidden">
                  <img src={d.img} alt={d.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" loading="lazy" />
                </div>
                <div className="p-6">
                  <h3 className="font-display text-2xl text-brand-gold mb-2">{d.title}</h3>
                  <p className="text-brand-cream/75">{d.desc}</p>
                </div>
              </div>
            ))}
          </div>
          <div className="text-center mt-12">
            <Link to="/menu" className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-brand-gold text-brand-brown-900 font-semibold hover:bg-brand-gold-bright btn-lift">
              Explore Full Menu
            </Link>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 sm:py-24 bg-brand-cream-soft">
        <div className="max-w-4xl mx-auto text-center px-4">
          <div className="arabesque-divider mb-6">
            <span className="text-brand-gold text-2xl">✦</span>
          </div>
          <h2 className="font-display text-4xl sm:text-5xl text-brand-brown-900 font-bold mb-5 leading-tight">
            Reserve Your Table Today
          </h2>
          <p className="text-brand-brown-700/80 text-lg mb-8 max-w-2xl mx-auto">
            Brunch and lunch reservations are recommended. Let us prepare an unforgettable Omani
            dining experience for you and your loved ones.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link to="/reservation" className="px-7 py-3.5 rounded-full bg-brand-brown-900 text-brand-cream font-semibold hover:bg-brand-brown-800 btn-lift shadow-lg">
              Reserve Now
            </Link>
            <a href="tel:+96899000204" className="px-7 py-3.5 rounded-full bg-white border border-brand-brown-900/20 text-brand-brown-900 font-semibold hover:bg-brand-beige btn-lift">
              Call +968 9900 0204
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
