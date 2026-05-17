import { useState } from "react";
import PageHero from "../components/PageHero";
import { menuData } from "../data/menu";

export default function Menu() {
  const [openId, setOpenId] = useState<string | null>(menuData[0].id);

  const toggle = (id: string) => setOpenId((cur) => (cur === id ? null : id));

  return (
    <>
      <PageHero
        title="Our Menu"
        arabicTitle="قائمة الطعام"
        subtitle="A journey through authentic Omani flavors — from hearty breakfasts to fragrant karak and heritage desserts."
        image="/images/dukanah/dukanah-10.webp"
      />

      <section className="py-16 sm:py-20 bg-brand-cream-soft">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Intro */}
          <div className="text-center mb-10">
            <p className="text-brand-brown-700/80 max-w-2xl mx-auto">
              Tap any category below to explore the dishes. Prices are in OMR (Omani Rial).
              Vegetarian and vegan options are available — ask our staff.
            </p>
          </div>

          {/* Accordion */}
          <div className="space-y-3">
            {menuData.map((cat) => {
              const isOpen = openId === cat.id;
              return (
                <div
                  key={cat.id}
                  className={`rounded-2xl overflow-hidden border transition-all ${
                    isOpen ? "bg-white border-brand-gold/50 shadow-lg" : "bg-white/80 border-brand-beige hover:border-brand-gold/40"
                  }`}
                >
                  <button
                    onClick={() => toggle(cat.id)}
                    aria-expanded={isOpen}
                    className="w-full flex items-center justify-between gap-4 px-5 sm:px-6 py-5 text-left"
                  >
                    <div className="flex items-center gap-4">
                      <div className={`w-10 h-10 rounded-full flex items-center justify-center font-display font-bold text-sm shrink-0 transition-colors ${
                        isOpen ? "bg-brand-gold text-brand-brown-900" : "bg-brand-beige text-brand-brown-700"
                      }`}>
                        {cat.items.length}
                      </div>
                      <div>
                        <h3 className="font-display text-xl sm:text-2xl text-brand-brown-900 font-semibold leading-tight">
                          {cat.title}
                        </h3>
                        {cat.titleAr && (
                          <p className="font-arabic text-brand-gold text-sm mt-0.5">{cat.titleAr}</p>
                        )}
                      </div>
                    </div>
                    <svg
                      className={`w-6 h-6 text-brand-brown-700 transition-transform shrink-0 ${isOpen ? "rotate-180" : ""}`}
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                    </svg>
                  </button>

                  <div
                    className={`grid transition-all duration-300 ease-in-out ${
                      isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                    }`}
                  >
                    <div className="overflow-hidden">
                      <div className="px-5 sm:px-6 pb-6 pt-2">
                        <div className="h-px bg-gradient-to-r from-transparent via-brand-gold/40 to-transparent mb-5" />
                        <ul className="divide-y divide-brand-beige/60">
                          {cat.items.map((item) => (
                            <li key={item.name} className="py-4 flex items-start justify-between gap-4">
                              <div className="flex-1 min-w-0">
                                <h4 className="font-display text-base sm:text-lg text-brand-brown-900 font-semibold">
                                  {item.name}
                                </h4>
                                <p className="text-sm text-brand-brown-700/75 mt-1 leading-relaxed">
                                  {item.description}
                                </p>
                              </div>
                              <div className="shrink-0 font-display text-brand-gold font-bold text-base sm:text-lg whitespace-nowrap">
                                {item.price.toFixed(3)}
                                <span className="text-xs text-brand-brown-700/60 font-body font-normal ml-1">OMR</span>
                              </div>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Note */}
          <div className="mt-10 text-center text-sm text-brand-brown-700/70 border-t border-brand-beige pt-6">
            <p>
              All prices are in Omani Rial (OMR). Menu items subject to availability. Please inform
              our staff of any allergies.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
