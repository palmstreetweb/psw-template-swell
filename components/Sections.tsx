"use client";

import Image from "next/image";
import { siteContent } from "@/lib/content";

// Wave/Sun SVG floating decorators for Gallery
function FloatingSun({ className }: { className?: string }) {
  return (
    <svg 
      className={`absolute fill-on-accent/10 stroke-none pointer-events-none ${className}`} 
      viewBox="0 0 100 100" 
      aria-hidden="true"
    >
      <circle cx="50" cy="50" r="40" />
    </svg>
  );
}

function FloatingWave({ className }: { className?: string }) {
  return (
    <svg 
      className={`absolute stroke-on-accent/20 fill-none pointer-events-none ${className}`} 
      viewBox="0 0 120 40" 
      strokeWidth="3"
      strokeLinecap="round"
      aria-hidden="true"
    >
      <path d="M10 20c15-15 25-15 40 0s25 15 40 0 15-15 20-10" />
    </svg>
  );
}

export function Hero() {
  return (
    <section className="bg-base py-12 md:py-24 px-6 md:px-12 relative overflow-hidden" aria-label="Hero Introduction">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center min-h-[70vh]">
        
        {/* Left Column: Heading + Overlapping Collage */}
        <div className="lg:col-span-7 flex flex-col relative z-10">
          <h1 className="font-display text-[14vw] sm:text-[12vw] md:text-[10vw] lg:text-[9vw] font-black leading-[0.85] uppercase tracking-tighter text-accent flex flex-col">
            <span>{siteContent.hero.lines[0]}</span>
            <span className="pl-4 sm:pl-8 md:pl-16">{siteContent.hero.lines[1]}</span>
          </h1>
          
          <p className="mt-8 font-body text-sm sm:text-base text-ink/80 max-w-md leading-relaxed">
            Welcome to Pismo Beach's premier custom surf school. Grab a board, feel the stoke, and learn to ride the waves with our expert local coaches.
          </p>

          <div className="mt-8 flex flex-wrap gap-4">
            <a 
              href="#lessons"
              className="bg-accent text-on-accent font-body font-bold text-xs uppercase tracking-widest py-4 px-8 rounded-full shadow-lg hover:scale-105 active:scale-95 transition-all focus-visible:outline-2"
            >
              Book a Lesson
            </a>
            <a 
              href="#about"
              className="border-2 border-ink text-ink font-body font-bold text-xs uppercase tracking-widest py-4 px-8 rounded-full hover:bg-ink hover:text-base transition-all focus-visible:outline-2"
            >
              Meet Kai
            </a>
          </div>
        </div>

        {/* Right Column: Dynamic Collage Layout */}
        <div className="lg:col-span-5 relative h-[380px] sm:h-[480px] md:h-[550px] w-full flex items-center justify-center">
          
          {/* Background Water splash image (Offset Mid-Left) */}
          <div className="absolute left-0 bottom-4 w-[60%] aspect-[4/3] sm:w-[55%] rounded-3xl overflow-hidden shadow-xl border-4 border-base rotate-[-4deg] transition-all hover:rotate-[-2deg] hover:scale-105 z-10">
            <Image
              src={siteContent.hero.waterImg}
              alt="Deep blue ocean water spray"
              fill
              sizes="(max-width: 768px) 50vw, 30vw"
              className="object-cover"
              loading="lazy"
            />
          </div>

          {/* Foreground Surfer riding wave (Interleaved Top-Right) */}
          <div className="absolute right-0 top-4 w-[75%] aspect-[3/4] sm:w-[70%] rounded-3xl overflow-hidden shadow-2xl border-4 border-base rotate-[3deg] transition-all hover:rotate-[1deg] hover:scale-105 z-20">
            <Image
              src={siteContent.hero.heroImg}
              alt="Surfer riding a wave under a sunny sky"
              fill
              sizes="(max-width: 768px) 80vw, 40vw"
              className="object-cover"
              priority
            />
          </div>

          {/* Decorative design elements */}
          <div className="absolute top-10 left-10 w-8 h-8 rounded-full bg-accent/20 animate-pulse pointer-events-none" />
          <div className="absolute bottom-20 right-10 w-12 h-12 rounded-full bg-accent/10 animate-bounce pointer-events-none" />
        </div>

      </div>
    </section>
  );
}

export function MeetCoach() {
  return (
    <section id="about" className="bg-accent text-on-accent py-20 px-6 md:px-12 lg:px-24" aria-label="About the Coach">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 items-center">
        
        {/* Left Column: Content */}
        <div className="lg:col-span-7">
          <h2 className="font-display text-5xl md:text-7xl font-black uppercase tracking-tight mb-8">
            {siteContent.instructor.heading}
          </h2>
          <p className="font-body text-sm sm:text-base md:text-lg leading-relaxed max-w-2xl opacity-90">
            {siteContent.instructor.body}
          </p>
          <div className="mt-8 flex items-center gap-4">
            <div className="w-12 h-0.5 bg-on-accent/50" />
            <span className="font-body text-xs font-bold tracking-widest uppercase opacity-75">
              10+ Years Coaching Experience
            </span>
          </div>
        </div>

        {/* Right Column: Large Rounded Portrait */}
        <div className="lg:col-span-5 flex justify-center">
          <div className="relative w-full max-w-[360px] aspect-[3/4] rounded-[2.5rem] overflow-hidden shadow-2xl border-4 border-on-accent/20 rotate-[2deg] hover:rotate-0 hover:scale-[1.02] transition-all duration-300">
            <Image
              src={siteContent.instructor.img}
              alt="Surf coach Kai standing with surfboard on beach"
              fill
              sizes="(max-width: 768px) 90vw, 30vw"
              className="object-cover"
              loading="lazy"
            />
          </div>
        </div>

      </div>
    </section>
  );
}

export function LessonPackages() {
  return (
    <section id="lessons" className="bg-base text-ink py-20 px-6 md:px-12 lg:px-24" aria-label="Lesson Packages">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
        
        {/* Left Column: Sticky Title */}
        <div className="lg:col-span-5 lg:sticky lg:top-28 h-fit">
          <h2 className="font-display text-5xl md:text-7xl font-black uppercase tracking-tighter text-accent leading-none">
            {siteContent.packages.heading}
          </h2>
          <p className="mt-6 font-body text-xs sm:text-sm text-ink/75 max-w-sm leading-relaxed">
            Choose the package that matches your comfort level. All lessons include premium soft-top boards, fitted rip-resistant wetsuits, and ocean safety guidance.
          </p>
        </div>

        {/* Right Column: Package List */}
        <div className="lg:col-span-7 flex flex-col gap-10">
          {siteContent.packages.items.map((pkg, idx) => (
            <div 
              key={pkg.label}
              className="group border-b border-ink/10 pb-8 flex items-start gap-5 hover:border-accent transition-colors duration-300"
            >
              {/* Custom Accent Diamond Bullet */}
              <span 
                className="w-5 h-5 flex-shrink-0 mt-1.5 rotate-45 border-2 border-accent bg-accent/10 group-hover:bg-accent transition-colors duration-300"
                aria-hidden="true"
              />
              <div>
                <h3 className="font-body font-bold text-xl uppercase tracking-wider text-accent group-hover:translate-x-1 transition-transform">
                  {pkg.label}
                </h3>
                <div className="mt-3 flex flex-col gap-2">
                  {pkg.desc.map((line, lIdx) => (
                    <p key={lIdx} className="font-body text-sm sm:text-base text-ink/80 leading-relaxed">
                      {line}
                    </p>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}

export function Testimonials() {
  return (
    <section className="bg-base text-ink py-20 px-6 md:px-12 lg:px-24 border-t border-ink/5" aria-label="Testimonials">
      <div className="max-w-7xl mx-auto">
        <h2 className="sr-only">What Our Surfers Say</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {siteContent.testimonials.map((t, idx) => {
            // Determine shades of accent using color-mix (light -> base -> dark)
            // Card 1: 15% accent, Card 2: 50% accent, Card 3: 100% accent (pure accent)
            let cardBg, cardText;
            if (idx === 0) {
              cardBg = "color-mix(in oklab, var(--accent) 15%, var(--base))";
              cardText = "var(--ink)";
            } else if (idx === 1) {
              cardBg = "color-mix(in oklab, var(--accent) 50%, var(--base))";
              cardText = "var(--ink)";
            } else {
              cardBg = "var(--accent)";
              cardText = "var(--on-accent)";
            }

            return (
              <div
                key={t.name}
                className="rounded-3xl p-8 md:p-10 flex flex-col justify-between min-h-[280px] shadow-md hover:-translate-y-2 hover:shadow-xl transition-all duration-300"
                style={{ 
                  backgroundColor: cardBg,
                  color: cardText,
                  border: idx !== 2 ? "1px solid rgba(13, 43, 48, 0.05)" : "none"
                }}
              >
                <blockquote className="font-display text-2xl md:text-3xl font-black uppercase tracking-tight leading-none mb-8">
                  &ldquo;{t.quote}&rdquo;
                </blockquote>
                <cite className="font-body text-xs font-bold uppercase tracking-widest not-italic opacity-80 block border-t border-current/10 pt-4">
                  &mdash; {t.name}
                </cite>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export function Gallery() {
  return (
    <section id="gallery" className="bg-accent text-on-accent py-24 px-6 md:px-12 relative overflow-hidden" aria-label="Gallery Portfolio">
      
      {/* Floating Decorative Shapes */}
      <FloatingSun className="w-48 h-48 -top-12 -right-12" />
      <FloatingSun className="w-32 h-32 bottom-20 -left-10" />
      <FloatingWave className="w-40 h-20 top-[15%] left-[8%] rotate-12" />
      <FloatingWave className="w-36 h-18 bottom-[20%] right-[5%] rotate-[-15deg]" />

      <div className="max-w-7xl mx-auto relative z-10">
        
        {/* Giant Gallery Word */}
        <h2 className="font-display text-[11vw] font-black uppercase tracking-tighter leading-none text-center text-on-accent mb-16 select-none">
          {siteContent.gallery.heading}
        </h2>

        {/* Collage of images */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          
          {/* Image 01 (Landscape, Rotated Left) */}
          <div className="relative aspect-[4/3] rounded-3xl overflow-hidden shadow-xl border-4 border-on-accent/10 hover:scale-105 hover:-rotate-1 hover:shadow-2xl transition-all duration-300">
            <Image
              src={siteContent.gallery.images[0]}
              alt="Surfers riding dynamic waves"
              fill
              sizes="(max-width: 768px) 95vw, 30vw"
              className="object-cover"
              loading="lazy"
            />
          </div>

          {/* Image 02 (Landscape, Rotated Right) */}
          <div className="relative aspect-[4/3] rounded-3xl overflow-hidden shadow-xl border-4 border-on-accent/10 hover:scale-105 hover:rotate-1 hover:shadow-2xl transition-all duration-300 lg:translate-y-6">
            <Image
              src={siteContent.gallery.images[1]}
              alt="Glistening ocean swell water"
              fill
              sizes="(max-width: 768px) 95vw, 30vw"
              className="object-cover"
              loading="lazy"
            />
          </div>

          {/* Image 03 (Landscape, Rotated Left) */}
          <div className="relative aspect-[4/3] rounded-3xl overflow-hidden shadow-xl border-4 border-on-accent/10 hover:scale-105 hover:-rotate-1 hover:shadow-2xl transition-all duration-300">
            <Image
              src={siteContent.gallery.images[2]}
              alt="Surfboard aligned on sandy beach shoreline"
              fill
              sizes="(max-width: 768px) 95vw, 30vw"
              className="object-cover"
              loading="lazy"
            />
          </div>

          {/* Image 04 (Landscape, Rotated Right) */}
          <div className="relative aspect-[4/3] rounded-3xl overflow-hidden shadow-xl border-4 border-on-accent/10 hover:scale-105 hover:rotate-1 hover:shadow-2xl transition-all duration-300 sm:translate-y-4 lg:-translate-y-4">
            <Image
              src={siteContent.gallery.images[3]}
              alt="Surfers paddling out to lineup at sunset"
              fill
              sizes="(max-width: 768px) 95vw, 30vw"
              className="object-cover"
              loading="lazy"
            />
          </div>

          {/* Image 05 (Landscape, Rotated Left) */}
          <div className="relative aspect-[4/3] rounded-3xl overflow-hidden shadow-xl border-4 border-on-accent/10 hover:scale-105 hover:-rotate-1 hover:shadow-2xl transition-all duration-300 sm:col-span-2 lg:col-span-1 lg:translate-y-2">
            <Image
              src={siteContent.gallery.images[4]}
              alt="Warm coastal sunrise lineup waves"
              fill
              sizes="(max-width: 768px) 95vw, 30vw"
              className="object-cover"
              loading="lazy"
            />
          </div>

        </div>

      </div>
    </section>
  );
}

export function Marquee() {
  const repeatedText = Array(12).fill(`${siteContent.marquee} • `).join("");
  return (
    <section className="bg-base py-6 border-y border-ink/15 overflow-hidden select-none" aria-label="Chasing the Swell announcement">
      <div className="flex w-max">
        <div className="animate-marquee whitespace-nowrap pr-4">
          <span className="font-display text-4xl md:text-6xl font-black uppercase tracking-widest text-accent">
            {repeatedText}
          </span>
        </div>
        <div className="animate-marquee whitespace-nowrap pr-4" aria-hidden="true">
          <span className="font-display text-4xl md:text-6xl font-black uppercase tracking-widest text-accent">
            {repeatedText}
          </span>
        </div>
      </div>
    </section>
  );
}

export function HowItWorks() {
  return (
    <section className="bg-base text-ink py-16 md:py-24 px-6 md:px-12 lg:px-24 border-t border-ink/5" aria-label="How it works onboarding process">
      <div className="max-w-7xl mx-auto">
        <span className="font-body text-xs font-bold text-accent uppercase tracking-widest mb-3 block">
          First Day Guide
        </span>
        <h2 className="font-display text-5xl md:text-7xl font-black uppercase tracking-tight text-ink mb-16">
          {siteContent.steps.heading}
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {siteContent.steps.items.map((step) => (
            <div key={step.num} className="group flex flex-col gap-4">
              <span className="font-display text-6xl md:text-7xl font-black text-accent/25 group-hover:text-accent/50 transition-colors duration-300 block select-none">
                {step.num}
              </span>
              <div className="border-t-2 border-accent/20 pt-4">
                <h3 className="font-body font-bold text-xl uppercase tracking-wide text-ink mb-3 block">
                  {step.title}
                </h3>
                <p className="font-body text-sm text-ink/75 leading-relaxed block">
                  {step.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function FaqSection() {
  return (
    <section className="bg-base text-ink py-20 md:py-24 px-6 md:px-12 lg:px-24 border-t border-ink/5" aria-label="Frequently Asked Questions">
      <div className="max-w-4xl mx-auto">
        <h2 className="font-display text-4xl md:text-6xl font-black uppercase tracking-tight text-center text-accent mb-16">
          {siteContent.faq.heading}
        </h2>
        
        <div className="flex flex-col">
          {siteContent.faq.items.map((item, idx) => (
            <details 
              key={idx} 
              className="group border-b border-ink/10 py-6 cursor-pointer select-none"
            >
              <summary className="font-body font-bold text-base md:text-lg uppercase tracking-wide text-ink list-none flex items-center justify-between outline-none hover:text-accent transition-colors duration-200">
                <span>{item.question}</span>
                {/* Visual plus/minus indicator */}
                <svg 
                  className="w-5 h-5 stroke-accent fill-none transition-transform duration-300 group-open:rotate-45" 
                  viewBox="0 0 24 24" 
                  strokeWidth="2.5"
                  aria-hidden="true"
                >
                  <path d="M12 5v14M5 12h14" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </summary>
              <div className="mt-4 font-body text-sm text-ink/80 leading-relaxed pl-2 cursor-text select-text">
                <p>{item.answer}</p>
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

