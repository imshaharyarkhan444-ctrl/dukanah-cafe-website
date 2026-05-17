import { useState, useMemo } from "react";
import PageHero from "../components/PageHero";
import Stars from "../components/Stars";
import { initialReviews, type Review } from "../data/reviews";

export default function Reviews() {
  const [reviews, setReviews] = useState<Review[]>(initialReviews);
  const [form, setForm] = useState({ name: "", rating: 5, text: "" });
  const [hoverRating, setHoverRating] = useState(0);
  const [submitted, setSubmitted] = useState(false);

  const avgRating = useMemo(() => {
    if (reviews.length === 0) return 0;
    return reviews.reduce((s, r) => s + r.rating, 0) / reviews.length;
  }, [reviews]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name.trim() || !form.text.trim()) return;
    const newReview: Review = {
      id: `u${Date.now()}`,
      name: form.name.trim(),
      rating: form.rating,
      text: form.text.trim(),
      date: new Date().toISOString().split("T")[0],
      source: "Website",
    };
    setReviews((r) => [newReview, ...r]);
    setForm({ name: "", rating: 5, text: "" });
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 4000);
  };

  return (
    <>
      <PageHero
        title="Guest Reviews"
        arabicTitle="آراء ضيوفنا"
        subtitle="Real experiences from the Dukanah family. 4.2 stars across 2,057+ reviews."
        image="/images/dukanah/dukanah-17.webp"
      />

      {/* Summary */}
      <section className="py-14 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-gradient-to-br from-brand-brown-900 to-brand-brown-800 rounded-3xl p-8 sm:p-10 text-brand-cream text-center">
            <p className="font-arabic text-brand-gold text-xl mb-2">تقييمنا</p>
            <div className="flex items-center justify-center gap-3 mb-3">
              <span className="font-display text-6xl sm:text-7xl font-bold text-brand-cream">{avgRating.toFixed(1)}</span>
              <div className="text-left">
                <Stars rating={avgRating} size="lg" />
                <p className="text-brand-cream/70 text-sm mt-1">Based on {reviews.length} guest reviews</p>
              </div>
            </div>
            <p className="text-brand-cream/80 text-sm mt-3">
              Rated 4.2 out of 5 across 2,057 reviews on Google, TripAdvisor & Instagram
            </p>
          </div>
        </div>
      </section>

      {/* Reviews + Form */}
      <section className="py-16 bg-brand-cream-soft">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-3 gap-8">
          {/* Review list */}
          <div className="lg:col-span-2 space-y-5">
            <h2 className="font-display text-2xl sm:text-3xl text-brand-brown-900 font-bold mb-2">
              What Our Guests Say
            </h2>
            {reviews.map((r) => (
              <article key={r.id} className="bg-white rounded-2xl p-6 border border-brand-beige shadow-sm">
                <div className="flex items-start justify-between gap-4 mb-3 flex-wrap">
                  <div className="flex items-center gap-3">
                    <div className="w-11 h-11 rounded-full bg-gradient-to-br from-brand-gold to-brand-gold-dark flex items-center justify-center font-display font-bold text-brand-brown-900 text-lg">
                      {r.name.charAt(0).toUpperCase()}
                    </div>
                    <div>
                      <h4 className="font-display text-base text-brand-brown-900 font-semibold">{r.name}</h4>
                      <p className="text-xs text-brand-brown-700/60">
                        {new Date(r.date).toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" })}
                        {r.source && <span className="ml-2">• via {r.source}</span>}
                      </p>
                    </div>
                  </div>
                  <Stars rating={r.rating} size="sm" />
                </div>
                <p className="text-brand-brown-700/85 leading-relaxed">{r.text}</p>
              </article>
            ))}
          </div>

          {/* Form */}
          <aside className="lg:col-span-1">
            <div className="sticky top-24 bg-white rounded-2xl p-6 border border-brand-beige shadow-sm">
              <h3 className="font-display text-xl text-brand-brown-900 font-semibold mb-1">
                Write a Review
              </h3>
              <p className="text-sm text-brand-brown-700/70 mb-5">
                Share your experience at Dukanah Cafe with fellow guests.
              </p>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-brand-brown-900 mb-1.5">Your Name</label>
                  <input
                    type="text"
                    required
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder="Enter your name"
                    className="w-full px-4 py-2.5 rounded-lg border border-brand-beige bg-brand-cream-soft focus:border-brand-gold focus:outline-none focus:ring-2 focus:ring-brand-gold/30 transition-colors"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-brand-brown-900 mb-1.5">Rating</label>
                  <div className="flex gap-1">
                    {[1, 2, 3, 4, 5].map((s) => (
                      <button
                        key={s}
                        type="button"
                        onClick={() => setForm({ ...form, rating: s })}
                        onMouseEnter={() => setHoverRating(s)}
                        onMouseLeave={() => setHoverRating(0)}
                        className="focus:outline-none"
                        aria-label={`${s} stars`}
                      >
                        <svg
                          className={`w-8 h-8 transition-colors ${
                            s <= (hoverRating || form.rating) ? "star-filled" : "star-empty"
                          }`}
                          viewBox="0 0 20 20"
                          fill="currentColor"
                        >
                          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.286 3.957a1 1 0 00.95.69h4.162c.969 0 1.371 1.24.588 1.81l-3.37 2.448a1 1 0 00-.364 1.118l1.287 3.957c.3.921-.755 1.688-1.54 1.118l-3.37-2.448a1 1 0 00-1.175 0l-3.37 2.448c-.784.57-1.838-.197-1.539-1.118l1.287-3.957a1 1 0 00-.364-1.118L2.05 9.384c-.783-.57-.38-1.81.588-1.81h4.162a1 1 0 00.95-.69l1.286-3.957z" />
                        </svg>
                      </button>
                    ))}
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-brand-brown-900 mb-1.5">Your Review</label>
                  <textarea
                    required
                    rows={5}
                    value={form.text}
                    onChange={(e) => setForm({ ...form, text: e.target.value })}
                    placeholder="Tell us about your visit..."
                    className="w-full px-4 py-2.5 rounded-lg border border-brand-beige bg-brand-cream-soft focus:border-brand-gold focus:outline-none focus:ring-2 focus:ring-brand-gold/30 transition-colors resize-none"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full px-6 py-3 rounded-full bg-brand-brown-900 text-brand-cream font-semibold hover:bg-brand-brown-800 btn-lift"
                >
                  Submit Review
                </button>
                {submitted && (
                  <div className="bg-green-50 border border-green-200 text-green-800 text-sm rounded-lg p-3 text-center">
                    ✓ Thank you! Your review has been posted.
                  </div>
                )}
              </form>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
