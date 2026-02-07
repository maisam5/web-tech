import Image from 'next/image';
import type { FC } from 'react';

const About: FC = () => {
  return (
    <section id='about' className="relative mt-5 py-20 flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/images/bgi.jpg"
          alt="Artistic abstract background"
          fill
          className="object-cover brightness-[0.4] contrast-[1.15]"
          priority
          quality={85}
        />
        {/* Optional subtle overlay for better text readability */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-black/50 to-black/70" />
      </div>

      {/* Content */}
      <div className="relative z-10 px-6 md:px-12 max-w-4xl text-center text-white">
        <h1 className="text-6xl md:text-8xl font-serif font-light tracking-wider mb-10 text-white/95">
  About
</h1>

       <div className="text-2xl md:text-3xl font-light leading-snug space-y-5 text-gray-200 max-w-2xl">
  <p>We shape tomorrow’s stories today.</p>
  <p>Design with soul. Code with purpose.</p>
  <p>Welcome to the intersection of art & innovation.</p>
</div>
      </div>
    </section>
  );
};

export default About;
