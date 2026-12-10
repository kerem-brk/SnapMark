"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowRight, Menu, X } from "lucide-react";
import { Logo } from "@/components/Logo";

export const LandingNavbar: React.FC = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 backdrop-blur-xl bg-[#FAF8F5]/85 border-b border-[#D6D0C4]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        {/* Brand */}
        <Logo href="/" size={34} showBadge={true} showSubtitle={true} subtitleText="Code Image Studio" />

        {/* Desktop Navigation Links */}
        <nav className="hidden md:flex items-center gap-8 text-xs font-medium text-[#57534E]">
          <a href="#showcase" className="hover:text-[#18181B] transition-colors">
            Vitrin
          </a>
          <a href="#features" className="hover:text-[#18181B] transition-colors">
            Özellikler
          </a>
          <a href="#faq" className="hover:text-[#18181B] transition-colors">
            Sıkça Sorulanlar
          </a>
        </nav>

        {/* Right CTA */}
        <div className="hidden sm:flex items-center gap-3">
          <Link
            href="/studio"
            className="flex items-center gap-2 px-4 py-2 rounded-xl bg-[#FF4F00] hover:bg-[#EA580C] text-white font-semibold text-xs shadow-md shadow-[#FF4F00]/20 hover:-translate-y-0.5 transition-all cursor-pointer group"
          >
            <span>Stüdyoyu Aç</span>
            <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
          </Link>
        </div>

        {/* Mobile Hamburger Button */}
        <div className="md:hidden flex items-center gap-2">
          <Link
            href="/studio"
            className="px-3 py-1.5 rounded-lg bg-[#FF4F00] text-white font-semibold text-xs"
          >
            Stüdyo
          </Link>
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 rounded-lg bg-[#FAF8F5] border border-[#D6D0C4] text-[#57534E] hover:text-[#18181B]"
            aria-label="Menü"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {mobileMenuOpen && (
        <div className="md:hidden border-b border-[#D6D0C4] bg-[#F4F1EA]/95 px-4 py-4 space-y-3">
          <a
            href="#showcase"
            onClick={() => setMobileMenuOpen(false)}
            className="block text-sm font-medium text-[#57534E] hover:text-[#18181B] py-1"
          >
            Vitrin
          </a>
          <a
            href="#features"
            onClick={() => setMobileMenuOpen(false)}
            className="block text-sm font-medium text-[#57534E] hover:text-[#18181B] py-1"
          >
            Özellikler
          </a>
          <a
            href="#faq"
            onClick={() => setMobileMenuOpen(false)}
            className="block text-sm font-medium text-[#57534E] hover:text-[#18181B] py-1"
          >
            Sıkça Sorulanlar
          </a>
          <div className="pt-2 border-t border-[#D6D0C4]">
            <Link
              href="/studio"
              onClick={() => setMobileMenuOpen(false)}
              className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl bg-[#FF4F00] hover:bg-[#EA580C] text-white font-semibold text-xs transition-colors"
            >
              <span>Stüdyoyu Başlat</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      )}
    </header>
  );
};
