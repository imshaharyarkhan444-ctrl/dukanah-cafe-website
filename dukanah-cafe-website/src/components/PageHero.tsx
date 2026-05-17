type Props = {
  title: string;
  subtitle?: string;
  arabicTitle?: string;
  image: string;
};

export default function PageHero({ title, subtitle, arabicTitle, image }: Props) {
  return (
    <section className="relative h-[50vh] min-h-[360px] w-full overflow-hidden">
      <img
        src={image}
        alt={title}
        className="absolute inset-0 w-full h-full object-cover"
        loading="eager"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-brand-brown-900/80 via-brand-brown-900/70 to-brand-brown-900/90" />
      <div className="relative z-10 h-full flex flex-col items-center justify-center text-center px-4">
        {arabicTitle && (
          <span className="font-arabic text-brand-gold text-xl sm:text-2xl mb-3 animate-fade-in">{arabicTitle}</span>
        )}
        <h1 className="font-display text-4xl sm:text-5xl md:text-6xl text-brand-cream font-bold max-w-4xl animate-fade-up">
          {title}
        </h1>
        {subtitle && (
          <p className="mt-4 max-w-2xl text-brand-cream/85 text-base sm:text-lg animate-fade-up" style={{ animationDelay: "0.2s" }}>
            {subtitle}
          </p>
        )}
      </div>
    </section>
  );
}
