import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <section className="min-h-[70vh] flex items-center justify-center px-4 py-20 bg-brand-cream-soft">
      <div className="text-center max-w-lg">
        <p className="font-display text-8xl text-brand-gold font-bold mb-4">404</p>
        <h1 className="font-display text-3xl text-brand-brown-900 font-bold mb-3">Page Not Found</h1>
        <p className="text-brand-brown-700/80 mb-8">
          Sorry, the page you're looking for doesn't exist. Let's get you back to something delicious.
        </p>
        <Link to="/" className="inline-flex px-7 py-3 rounded-full bg-brand-brown-900 text-brand-cream font-semibold hover:bg-brand-brown-800 btn-lift">
          Back to Home
        </Link>
      </div>
    </section>
  );
}
