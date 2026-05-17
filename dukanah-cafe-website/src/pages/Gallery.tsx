import PageHero from "../components/PageHero";

const galleryItems = [
  { src: "/images/dukanah/dukanah-01.webp", alt: "Dukanah Cafe beef meshakek wrap with coffee" },
  { src: "/images/dukanah/dukanah-02.webp", alt: "Traditional Omani breakfast platter at Dukanah Cafe" },
  { src: "/images/dukanah/dukanah-03.webp", alt: "Dukanah Cafe exterior sign in Muscat" },
  { src: "/images/dukanah/dukanah-04.webp", alt: "Dukanah Cafe counter and traditional decor" },
  { src: "/images/dukanah/dukanah-05.webp", alt: "Heritage inspired Dukanah Cafe interior seating" },
  { src: "/images/dukanah/dukanah-06.webp", alt: "Dukanah Cafe outdoor seating and entrance" },
  { src: "/images/dukanah/dukanah-07.webp", alt: "Omani meat dishes with bread and tea" },
  { src: "/images/dukanah/dukanah-08.webp", alt: "Cozy Omani heritage dining room at Dukanah Cafe" },
  { src: "/images/dukanah/dukanah-09.webp", alt: "Dukanah breakfast platter menu presentation" },
  { src: "/images/dukanah/dukanah-10.webp", alt: "Omani breakfast with brass coffee pot and tea" },
  { src: "/images/dukanah/dukanah-11.webp", alt: "Omani meat quellyah served with bread and sides" },
  { src: "/images/dukanah/dukanah-12.webp", alt: "Dukanah traditional meal menu collage" },
  { src: "/images/dukanah/dukanah-13.webp", alt: "Dukanah desserts and fruit salad menu collage" },
  { src: "/images/dukanah/dukanah-14.webp", alt: "Instagram reel from Dukanah Cafe" },
  { src: "/images/dukanah/dukanah-15.webp", alt: "Instagram reel preview for Dukanah Cafe" },
  { src: "/images/dukanah/dukanah-16.webp", alt: "Instagram reel content from Dukanah Cafe" },
  { src: "/images/dukanah/dukanah-17.webp", alt: "Pouring traditional Omani coffee at Dukanah Cafe" },
  { src: "/images/dukanah/dukanah-18.webp", alt: "Dukanah Cafe rice, meat and salad dining scene" },
];

export default function Gallery() {
  return (
    <>
      <PageHero
        title="Gallery"
        arabicTitle="المعرض"
        subtitle="A visual journey through Dukanah Cafe’s authentic Omani food, warm interiors, coffee culture, and heritage atmosphere."
        image="/images/dukanah/dukanah-05.webp"
      />

      <section className="py-16 sm:py-20 bg-brand-cream-soft">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <p className="font-arabic text-brand-gold text-xl mb-3">لحظات دكانة</p>
            <h2 className="font-display text-3xl sm:text-4xl text-brand-brown-900 font-bold mb-4">
              Real Moments from Dukanah Cafe
            </h2>
            <p className="text-brand-brown-700/80 max-w-2xl mx-auto">
              Explore our food, coffee, interiors, and authentic Omani dining atmosphere.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 auto-rows-[260px]">
            {galleryItems.map((item, index) => (
              <figure
                key={item.src}
                className={`group relative overflow-hidden rounded-3xl shadow-sm border border-brand-beige bg-white card-hover ${
                  index === 4 || index === 9 ? "sm:col-span-2" : ""
                }`}
              >
                <img
                  src={item.src}
                  alt={item.alt}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  loading={index < 3 ? "eager" : "lazy"}
                />
                <figcaption className="absolute inset-x-0 bottom-0 p-4 bg-gradient-to-t from-brand-brown-900/80 to-transparent text-brand-cream text-sm opacity-0 group-hover:opacity-100 transition-opacity">
                  {item.alt}
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
