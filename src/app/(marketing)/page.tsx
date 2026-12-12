import { Header } from '@/components/layout/Header';
import { HeroSection } from '@/components/sections/HeroSection';
import { hotel } from '@/data/hotel';

export default function HomePage() {
  return (
    <>
      <Header />

      <main>
        <HeroSection />

        <section className="mx-auto max-w-7xl px-container py-section text-center">
          <p className="mb-4 text-sm tracking-[0.2em] text-brand uppercase">
            Welcome to {hotel.name}
          </p>

          <h2 className="font-display text-4xl md:text-6xl">
            A place to slow down
            <br />
            and reconnect.
          </h2>

          <p className="mx-auto mt-6 max-w-2xl leading-8 text-muted">
            Discover a thoughtfully designed coastal retreat
            where comfort, nature and exceptional hospitality
            come together.
          </p>
        </section>
      </main>
    </>
  );
}