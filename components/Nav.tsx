"use client";

import { useState, useEffect, useRef } from "react";
import { siteContent } from "@/lib/content";

export function Logo() {
  return (
    <div className="flex items-center gap-2.5 group">
      <svg 
        className="w-9 h-9 stroke-accent fill-none transition-transform duration-500 group-hover:rotate-12" 
        viewBox="0 0 24 24" 
        strokeWidth="2"
        aria-hidden="true"
      >
        {/* Sun shape */}
        <circle cx="12" cy="8" r="4.5" className="fill-accent/15" />
        {/* Double wave shapes */}
        <path d="M2 15.5c3.5-2.5 6.5-2.5 10 0s6.5 2.5 10 0" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M2 19.5c3.5-2.5 6.5-2.5 10 0s6.5 2.5 10 0" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
      <span className="font-display text-2xl font-black tracking-tight text-ink">
        {siteContent.brand.name}
      </span>
    </div>
  );
}

export default function Nav() {
  const [isOpen, setIsOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("");
  const [mounted, setMounted] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    setMounted(true);
  }, []);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    if (isOpen) {
      document.body.classList.add("no-scroll");
    } else {
      document.body.classList.remove("no-scroll");
    }
    return () => {
      document.body.classList.remove("no-scroll");
    };
  }, [isOpen]);

  // Scroll Spy logic to detect active section
  useEffect(() => {
    const sectionIds = ["about", "lessons", "gallery"];
    
    // Clear active section if scrolled to top
    const handleScroll = () => {
      if (window.scrollY < 120) {
        setActiveSection("");
      }
    };
    window.addEventListener("scroll", handleScroll);

    const observers = sectionIds.map((id) => {
      const el = document.getElementById(id);
      if (!el) return null;

      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            setActiveSection(id);
          }
        },
        {
          rootMargin: "-25% 0px -55% 0px", // Trigger when section occupies focal region
          threshold: 0,
        }
      );
      observer.observe(el);
      return { observer, el };
    });

    return () => {
      window.removeEventListener("scroll", handleScroll);
      observers.forEach((obs) => {
        if (obs) obs.observer.unobserve(obs.el);
      });
    };
  }, []);

  // Handle Escape key to close menu
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setIsOpen(false);
        triggerRef.current?.focus();
      }
    };
    if (isOpen) {
      window.addEventListener("keydown", handleKeyDown);
    }
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen]);

  // Trap focus inside drawer
  useEffect(() => {
    if (isOpen && menuRef.current) {
      const focusableElements = menuRef.current.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled])'
      );
      
      if (focusableElements.length > 0) {
        const firstElement = focusableElements[0];
        const lastElement = focusableElements[focusableElements.length - 1];
        
        firstElement.focus();

        const handleFocusTrap = (e: KeyboardEvent) => {
          if (e.key !== "Tab") return;

          if (e.shiftKey) {
            if (document.activeElement === firstElement) {
              lastElement.focus();
              e.preventDefault();
            }
          } else {
            if (document.activeElement === lastElement) {
              firstElement.focus();
              e.preventDefault();
            }
          }
        };

        window.addEventListener("keydown", handleFocusTrap);
        return () => {
          window.removeEventListener("keydown", handleFocusTrap);
        };
      }
    }
  }, [isOpen]);

  const toggleMenu = () => setIsOpen(!isOpen);
  const closeMenu = () => {
    setIsOpen(false);
    triggerRef.current?.focus();
  };

  return (
    <header className="sticky top-0 w-full bg-base border-b border-ink/10 py-4 px-6 md:px-12 z-50 transition-colors duration-300">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        
        {/* Desktop Nav: Links Left */}
        <nav className="hidden md:flex items-center gap-8 w-1/3">
          {siteContent.nav.links.map((link) => {
            const sectionId = link.href.substring(1);
            const isActive = mounted && activeSection === sectionId;
            return (
              <a
                key={link.label}
                href={link.href}
                className={`relative text-sm font-body font-bold uppercase tracking-wider py-1 select-none transition-all duration-300 ${
                  isActive ? "text-accent scale-105 font-black" : "text-ink hover:text-accent"
                }`}
              >
                {link.label}
                {/* Accent Underline Animation */}
                <span 
                  className={`absolute bottom-0 left-0 w-full h-[2.5px] bg-accent transform transition-transform duration-300 origin-left ${
                    isActive ? "scale-x-100" : "scale-x-0"
                  }`} 
                />
              </a>
            );
          })}
        </nav>

        {/* Center Logo */}
        <div className="flex md:justify-center md:w-1/3">
          <a href="#" aria-label="SWELL Surf School home page">
            <Logo />
          </a>
        </div>

        {/* Desktop Nav: CTA Right */}
        <div className="hidden md:flex justify-end w-1/3">
          <a 
            href="#lessons"
            className="inline-block bg-accent text-on-accent font-body font-bold text-xs uppercase tracking-wider py-3.5 px-6 rounded-full hover:scale-105 active:scale-95 transition-all shadow-md focus-visible:outline-2"
          >
            {siteContent.nav.cta}
          </a>
        </div>

        {/* Mobile Nav Button (Hamburger) */}
        <button
          ref={triggerRef}
          onClick={toggleMenu}
          aria-expanded={isOpen}
          aria-controls="mobile-nav-menu"
          aria-label={isOpen ? "Close menu" : "Open menu"}
          className="md:hidden flex flex-col justify-center items-center w-11 h-11 border border-ink/10 rounded-full hover:bg-ink/5 active:scale-95 transition-all focus-visible:outline-2 cursor-pointer z-50"
        >
          <span className="sr-only">Menu</span>
          <div className="flex flex-col gap-1.5 w-5">
            <span className={`h-0.5 w-full bg-ink rounded transition-all duration-300 ${isOpen ? "rotate-45 translate-y-2" : ""}`} />
            <span className={`h-0.5 w-full bg-ink rounded transition-all duration-300 ${isOpen ? "opacity-0" : ""}`} />
            <span className={`h-0.5 w-full bg-ink rounded transition-all duration-300 ${isOpen ? "-rotate-45 -translate-y-2" : ""}`} />
          </div>
        </button>

      </div>

      {/* Mobile Drawer Panel (Fully Opaque, z-60) */}
      <div
        id="mobile-nav-menu"
        ref={menuRef}
        aria-hidden={!isOpen}
        className={`fixed inset-0 min-h-[100dvh] w-full bg-base transition-transform duration-300 ease-out z-[60] flex flex-col justify-between p-8 md:hidden ${
          isOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        {/* Drawer Header */}
        <div className="flex items-center justify-between">
          <Logo />
          
          {/* Close button */}
          <button
            onClick={closeMenu}
            aria-label="Close menu"
            className="flex items-center justify-center w-11 h-11 border border-ink/10 rounded-full hover:bg-ink/5 active:scale-95 transition-all focus-visible:outline-2 cursor-pointer"
          >
            <svg 
              className="w-5 h-5 stroke-ink fill-none" 
              viewBox="0 0 24 24" 
              strokeWidth="2.5"
              aria-hidden="true"
            >
              <path d="M18 6L6 18M6 6l12 12" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
        </div>

        {/* Drawer Body (Stacked links) */}
        <nav className="flex flex-col gap-8 my-auto items-center">
          {siteContent.nav.links.map((link) => {
            const sectionId = link.href.substring(1);
            const isActive = mounted && activeSection === sectionId;
            return (
              <a
                key={link.label}
                href={link.href}
                onClick={closeMenu}
                className={`font-display text-4xl font-black uppercase tracking-tight block min-h-[44px] flex items-center justify-center transition-all duration-300 relative ${
                  isActive ? "text-accent scale-105 font-bold" : "text-ink hover:text-accent"
                }`}
              >
                {link.label}
                {isActive && (
                  <span className="absolute -left-6 top-1/2 -translate-y-1/2 w-2.5 h-2.5 bg-accent rounded-full animate-ping" />
                )}
              </a>
            );
          })}
          <a
            href="#lessons"
            onClick={closeMenu}
            className="mt-4 bg-accent text-on-accent font-body font-bold text-sm uppercase tracking-wider py-4 px-8 rounded-full shadow-lg hover:scale-105 active:scale-95 transition-all w-full text-center block min-h-[44px]"
          >
            {siteContent.nav.cta}
          </a>
        </nav>

        {/* Drawer Footer info */}
        <div className="text-center font-body text-[10px] text-ink/40 uppercase tracking-widest">
          &copy; {new Date().getFullYear()} {siteContent.brand.name} &bull; PISMO BEACH
        </div>
      </div>
    </header>
  );
}

