import PageHero from "../components/PageHero";

type ServiceGroup = {
  title: string;
  titleAr?: string;
  icon: string;
  items: string[];
};

const serviceGroups: ServiceGroup[] = [
  {
    title: "Accessibility",
    titleAr: "سهولة الوصول",
    icon: "♿",
    items: [
      "Wheelchair accessible entrance",
      "Wheelchair accessible parking lot",
      "Wheelchair accessible restroom",
      "Wheelchair accessible seating",
    ],
  },
  {
    title: "Service Options",
    titleAr: "خيارات الخدمة",
    icon: "🍽️",
    items: [
      "Outdoor seating",
      "No-contact delivery",
      "Delivery",
      "Takeout",
      "Dine-in",
      "Onsite services",
    ],
  },
  {
    title: "Offerings",
    titleAr: "قائمة المميزات",
    icon: "✨",
    items: [
      "Coffee",
      "Halal food",
      "Healthy options",
      "Late-night food",
      "Quick bite",
      "Small plates",
      "Vegan options",
      "Vegetarian options",
    ],
  },
  {
    title: "Dining Options",
    titleAr: "خيارات الطعام",
    icon: "🕰️",
    items: [
      "Breakfast",
      "Brunch",
      "Lunch",
      "Dinner",
      "Catering",
      "Dessert",
      "Seating",
      "Table service",
    ],
  },
  {
    title: "Atmosphere",
    titleAr: "الأجواء",
    icon: "🕯️",
    items: ["Casual", "Cozy", "Historic", "Quiet", "Romantic", "Trendy", "Upscale"],
  },
  {
    title: "Parking",
    titleAr: "مواقف السيارات",
    icon: "🅿️",
    items: [
      "Free parking lot",
      "Free street parking",
      "Paid parking lot",
      "Usually plenty of parking",
    ],
  },
];

export default function Services() {
  return (
    <>
      <PageHero
        title="Services & Amenities"
        arabicTitle="خدماتنا ومرافقنا"
        subtitle="Everything we offer to make your visit comfortable, memorable, and authentically Omani."
        image="/images/dukanah/dukanah-08.webp"
      />

      <section className="py-16 sm:py-20 bg-brand-cream-soft">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <p className="font-arabic text-brand-gold text-xl mb-3">ماذا نقدم</p>
            <h2 className="font-display text-3xl sm:text-4xl text-brand-brown-900 font-bold mb-4">
              Designed for Every Guest
            </h2>
            <p className="text-brand-brown-700/80 max-w-2xl mx-auto">
              From accessibility to ambiance, every detail at Dukanah is thoughtfully curated.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {serviceGroups.map((g) => (
              <div key={g.title} className="bg-white rounded-2xl p-6 border border-brand-beige card-hover">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-brand-gold/20 to-brand-gold/10 flex items-center justify-center text-2xl">
                    {g.icon}
                  </div>
                  <div>
                    <h3 className="font-display text-lg text-brand-brown-900 font-semibold">{g.title}</h3>
                    {g.titleAr && <p className="font-arabic text-brand-gold text-xs">{g.titleAr}</p>}
                  </div>
                </div>
                <ul className="space-y-2">
                  {g.items.map((item) => (
                    <li key={item} className="flex items-start gap-2 text-sm text-brand-brown-700/85">
                      <svg className="w-4 h-4 text-brand-gold shrink-0 mt-0.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                      </svg>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Highlight banner */}
          <div className="mt-14 bg-gradient-to-r from-brand-brown-900 via-brand-brown-800 to-brand-brown-900 rounded-3xl p-8 sm:p-12 text-center text-brand-cream relative overflow-hidden">
            <div className="absolute inset-0 pattern-bg opacity-20" />
            <div className="relative">
              <p className="font-arabic text-brand-gold text-xl mb-2">ضيافة عُمانية</p>
              <h3 className="font-display text-3xl sm:text-4xl font-bold mb-4">
                True Omani Hospitality, Always
              </h3>
              <p className="text-brand-cream/85 max-w-2xl mx-auto mb-6">
                Whether you're grabbing a quick karak or settling in for a full family dinner,
                every guest is welcomed with the same warmth that defines our heritage.
              </p>
              <a href="tel:+96899000204" className="inline-flex items-center gap-2 px-7 py-3 rounded-full bg-brand-gold text-brand-brown-900 font-semibold hover:bg-brand-gold-bright btn-lift">
                Call Us +968 9900 0204
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
