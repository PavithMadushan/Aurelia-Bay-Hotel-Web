import Image from 'next/image';
import { Button } from '@/components/ui/Button';

export function HeroSection() {
  return (
    <section className="relative flex min-h-[680px] items-center overflow-hidden">
      <Image
        src="/images/hotel/hero-resort.webp"
        alt="Aurelia Bay tropical resort with an infinity pool"
        fill
        priority
        sizes="100vw"
        className="object-cover"
      />

      <div className="absolute inset-0 bg-black/35" />

      <div className="relative z-10 mx-auto w-full max-w-7xl px-container py-32 text-white">
        <p className="mb-5 text-sm tracking-[0.25em] uppercase">
          Discover a world of tranquility
        </p>

        <h1 className="max-w-3xl font-display text-5xl leading-tight md:text-7xl">
          Your escape.
          <br />
          Your sanctuary.
        </h1>

        <p className="mt-6 max-w-xl text-base leading-8 text-white/90 md:text-lg">
          Experience exceptional hospitality, peaceful
          surroundings and unforgettable moments.
        </p>

        <div className="mt-9">
          <Button href="/rooms">
            Explore Our Rooms
          </Button>
        </div>
      </div>
    </section>
  );
}