import PageHero from "../components/PageHero";

export default function About() {
  return (
    <>
      <PageHero
        title="Our Story"
        arabicTitle="قصتنا"
        subtitle="A celebration of Omani heritage, warm hospitality, and flavors that have been passed down through generations."
        image="/images/dukanah/dukanah-08.webp"
      />

      {/* Intro */}
      <section className="py-20 sm:py-24 bg-brand-cream-soft">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="font-arabic text-brand-gold text-xl mb-3">أهلاً وسهلاً</p>
          <h2 className="font-display text-3xl sm:text-4xl text-brand-brown-900 font-bold mb-6">
            Welcome to Dukanah Cafe
          </h2>
          <p className="text-lg leading-relaxed text-brand-brown-700/90 mb-5">
            Dukanah Cafe / مقهى دكانة is an authentic Omani café celebrating traditional cuisine,
            warm hospitality, and heritage-inspired interiors. From slow-cooked breakfasts and
            fragrant karak tea to Omani coffee poured with love — every detail is rooted in the
            culture that makes Oman so uniquely welcoming.
          </p>
          <p className="text-lg leading-relaxed text-brand-brown-700/80">
            Whether you're joining us for breakfast, lunch, or dinner — as a family, a group of
            friends, a traveler discovering Muscat, or a solo diner seeking comfort — Dukanah is
            your home away from home.
          </p>
        </div>
      </section>

      {/* Values grid */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { title: "Authentic Cuisine", desc: "Traditional Omani recipes, prepared with pride and authentic spices.", icon: "🍲" },
              { title: "Warm Hospitality", desc: "Every guest is family. Experience the generous spirit of Oman.", icon: "🤝" },
              { title: "Heritage Interiors", desc: "Arabesque arches, brass lanterns, and cozy heritage ambiance.", icon: "🕌" },
              { title: "Breakfast Culture", desc: "Start your day the Omani way — slow, flavorful, and shared.", icon: "🌅" },
              { title: "Karak Tea", desc: "Our signature brew — the soul of every Omani gathering.", icon: "🫖" },
              { title: "Omani Coffee", desc: "Cardamom-infused kahwa served with premium Omani dates.", icon: "☕" },
              { title: "Cozy Dining", desc: "A quiet, romantic, and upscale atmosphere for every occasion.", icon: "🕯️" },
              { title: "For Everyone", desc: "Families, tourists, groups, and solo diners are all welcome.", icon: "✨" },
            ].map((v) => (
              <div key={v.title} className="bg-brand-cream-soft rounded-2xl p-6 border border-brand-beige card-hover">
                <div className="text-4xl mb-4">{v.icon}</div>
                <h3 className="font-display text-xl text-brand-brown-900 font-semibold mb-2">{v.title}</h3>
                <p className="text-sm text-brand-brown-700/80 leading-relaxed">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery */}
      <section className="py-20 bg-brand-cream-soft">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <p className="font-arabic text-brand-gold text-xl mb-3">أجواؤنا</p>
            <h2 className="font-display text-3xl sm:text-4xl text-brand-brown-900 font-bold">
              A Glimpse Inside Dukanah
            </h2>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <img src="/images/dukanah/dukanah-08.webp" alt="Dukanah Cafe interior" className="rounded-2xl h-48 md:h-64 w-full object-cover col-span-2 row-span-2" loading="lazy" />
            <img src="/images/dukanah/dukanah-10.webp" alt="Traditional Omani breakfast" className="rounded-2xl h-48 w-full object-cover" loading="lazy" />
            <img src="/images/dukanah/dukanah-17.webp" alt="Karak tea" className="rounded-2xl h-48 w-full object-cover" loading="lazy" />
            <img src="/images/dukanah/dukanah-13.webp" alt="Omani desserts" className="rounded-2xl h-48 w-full object-cover col-span-2" loading="lazy" />
          </div>
        </div>
      </section>

      {/* Perfect for */}
      <section className="py-20 bg-brand-brown-900 text-brand-cream">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="font-arabic text-brand-gold text-xl mb-3">مناسب لـ</p>
          <h2 className="font-display text-3xl sm:text-4xl font-bold mb-10 gold-underline">
            Perfect For Every Occasion
          </h2>
          <div className="flex flex-wrap justify-center gap-3">
            {["Breakfast", "Brunch", "Lunch", "Dinner", "Families", "Tourists", "Groups", "Solo Dining", "Business Meetings", "Romantic Evenings"].map((tag) => (
              <span key={tag} className="px-5 py-2.5 rounded-full bg-brand-brown-800 border border-brand-gold/30 text-brand-cream text-sm font-medium">
                {tag}
              </span>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
