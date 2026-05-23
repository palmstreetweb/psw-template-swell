"use client";

import { Logo } from "@/components/Nav";
import { siteContent } from "@/lib/content";

export default function Footer() {
  return (
    <footer className="bg-ink text-base py-16 px-6 md:px-12 lg:px-24 border-t border-accent/20" aria-label="Footer Area">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-start gap-12">
        
        {/* Left Section: Branding & Built tag */}
        <div className="flex flex-col gap-4">
          <Logo />
          <p className="font-body text-xs text-base/60 mt-2">
            Professional surf coaching on the central coast.
          </p>
          <a
            href="https://palmstreetweb.design"
            target="_blank"
            rel="noopener noreferrer"
            className="font-body text-xs font-bold text-accent uppercase tracking-widest hover:underline mt-4"
          >
            {siteContent.footer.built}
          </a>
        </div>

        {/* Right Section: Contact details */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 md:gap-16">
          
          {/* Column 1: Location */}
          <div className="flex flex-col gap-3">
            <span className="font-body text-[10px] font-bold text-accent uppercase tracking-widest">
              Location
            </span>
            <address className="font-body text-sm not-italic text-base/80 leading-relaxed">
              {siteContent.footer.address.map((line) => (
                <span key={line} className="block">
                  {line}
                </span>
              ))}
            </address>
          </div>

          {/* Column 2: Get in Touch */}
          <div className="flex flex-col gap-3">
            <span className="font-body text-[10px] font-bold text-accent uppercase tracking-widest">
              Get in Touch
            </span>
            <div className="font-body text-sm text-base/80 flex flex-col gap-2">
              <a 
                href={`tel:${siteContent.footer.phone.replace(/\./g, '')}`} 
                className="hover:text-accent transition-colors block"
              >
                Phone: {siteContent.footer.phone}
              </a>
              <a 
                href={`mailto:${siteContent.footer.email}`} 
                className="hover:text-accent transition-colors block"
              >
                Email: {siteContent.footer.email}
              </a>
            </div>
          </div>

        </div>

      </div>

      {/* Underbar copyright */}
      <div className="max-w-7xl mx-auto border-t border-base/10 mt-12 pt-6 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs font-body text-base/40">
        <span>
          &copy; {new Date().getFullYear()} {siteContent.footer.brand}. All rights reserved.
        </span>
        <div className="flex gap-6">
          <a href="#" className="hover:underline">Privacy Policy</a>
          <a href="#" className="hover:underline">Terms of Service</a>
        </div>
      </div>
    </footer>
  );
}
