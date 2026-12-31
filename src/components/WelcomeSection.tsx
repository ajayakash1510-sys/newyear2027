import { SITE_CONTENT } from '../config/siteContent';
import { useReveal } from '../hooks/useReveal';

export function WelcomeSection() {
  const { welcome } = SITE_CONTENT;
  const { ref, isVisible } = useReveal<HTMLElement>({ threshold: 0.14 });

  return (
    <section
      id="welcome"
      ref={ref}
      className="relative scroll-mt-24 px-6 pb-20 pt-28 sm:px-10 sm:pb-24 sm:pt-36"
    >
      <div
        className={`reveal-base mx-auto max-w-3xl text-center ${
          isVisible ? 'reveal-visible' : ''
        }`}
      >
        <p className="text-xs font-medium tracking-[0.2em] text-[#D4AF7C]/90">
          {welcome.eyebrow}
        </p>

        <h2 className="mt-4 font-serif text-[clamp(2.15rem,4.6vw,3.5rem)] font-medium leading-[1.14] tracking-tight text-[#F8F6F1]">
          {welcome.heading}
        </h2>

        {welcome.subtitle && (
          <p className="mx-auto mt-3 max-w-xl font-serif text-lg italic text-[#C9B3DF]/90 sm:text-xl">
            {welcome.subtitle}
          </p>
        )}

        <div
          aria-hidden="true"
          className="mx-auto my-9 h-px w-16 bg-gradient-to-r from-transparent via-[#D4AF7C]/65 to-transparent"
        />

        <div className="mx-auto max-w-[62ch] space-y-6 text-left text-[15.5px] leading-[1.82] text-[#F8F6F1]/86 sm:text-center sm:text-[17px]">
          {welcome.paragraphs.map((paragraph, index) => (
            <p
              key={`welcome-p-${index}`}
              className="whitespace-pre-line"
            >
              {paragraph}
            </p>
          ))}
        </div>

        {welcome.closingNote && (
          <p className="mt-10 font-script text-[2rem] leading-none text-[#D4AF7C] sm:text-[2.35rem]">
            {welcome.closingNote}
          </p>
        )}
      </div>
    </section>
  );
}
