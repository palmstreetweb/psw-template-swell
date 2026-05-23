import Nav from "@/components/Nav";
import { Hero, HowItWorks, MeetCoach, LessonPackages, Testimonials, FaqSection, Gallery, Marquee } from "@/components/Sections";
import Footer from "@/components/Footer";
import StyleSwitcher from "@/components/StyleSwitcher";

export default function Home() {
  return (
    <>
      {/* 1. Nav Section (Cream background is global body base) */}
      <Nav />
      
      <main>
        {/* 2. Hero Section (Cream) */}
        <Hero />
        
        {/* Onboarding Guide (Cream) */}
        <HowItWorks />
        
        {/* 3. Meet Your Coach Section (Accent flood band) */}
        <MeetCoach />
        
        {/* 4. Lesson Packages Section (Cream) */}
        <LessonPackages />
        
        {/* 5. Testimonials Section (Cream) */}
        <Testimonials />
        
        {/* FAQ Accordion (Cream) */}
        <FaqSection />
        
        {/* 6. Gallery Section (Accent flood band) */}
        <Gallery />
        
        {/* 7. Scrolling Marquee (Cream) */}
        <Marquee />
      </main>

      {/* 8. Footer Section (Deep teal/navy band) */}
      <Footer />

      {/* 9. Live Customizer style switcher (Fixed bottom-center) */}
      <StyleSwitcher />
    </>
  );
}
