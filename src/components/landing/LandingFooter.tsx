"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, Sparkles, Keyboard } from "lucide-react";
import { ProjectLinks } from "@/components/ProjectLinks";
import { Logo } from "@/components/Logo";

export const LandingFooter: React.FC = () => {
  return (
    <footer className="border-t border-[#D6D0C4] bg-[#F4F1EA] relative overflow-hidden">
      {/* Pre-Footer Call to Action Banner */}
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-16 text-center">
        <div className="rounded-3xl p-8 sm:p-12 bg-[#FAF8F5]/90 border border-[#D6D0C4] shadow-2xl relative overflow-hidden">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FF4F00]/10 border border-[#FF4F00]/25 text-[#FF4F00] text-xs font-semibold mb-6">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Hemen Şimdi Başlayın</span>
          </span>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#18181B] tracking-tight mb-4">
            Kodlarınızı Sosyal Medyada <br />
            <span className="text-[#FF4F00] font-mono">
              Fark Edilir Kılın
            </span>
          </h2>

          <p className="text-[#57534E] text-sm sm:text-base max-w-xl mx-auto mb-8">
            Bulanık ekran görüntülerini geride bırakın. 4K çözünürlük ve profesyonel tasarım şablonlarıyla birkaç saniye içinde ilk görselinizi üretin.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="/studio"
              className="w-full sm:w-auto flex items-center justify-center gap-2.5 px-8 py-4 rounded-2xl bg-[#FF4F00] hover:bg-[#EA580C] text-white font-bold text-sm shadow-xl shadow-[#FF4F00]/20 hover:-translate-y-0.5 transition-all cursor-pointer group"
            >
              <span>Stüdyoyu Başlat (Ücretsiz)</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-6 text-xs text-[#57534E]">
            <span>✨ Kredi kartı gerekmez</span>
            <span>🔒 Kayıt veya üyelik yok</span>
            <span>⚡ 100% Tarayıcıda güvenli</span>
          </div>
        </div>
      </div>

      {/* Main Footer Links */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 border-t border-[#D6D0C4] flex flex-col sm:flex-row items-center justify-between gap-6">
        {/* Brand */}
        <Logo href="/" size={34} showBadge={false} showSubtitle={true} subtitleText="Pro Code Studio" />

        {/* Navigation Links */}
        <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-3 text-xs font-medium text-[#57534E]">
          <Link href="/studio" className="hover:text-[#18181B] transition-colors">
            Stüdyo
          </Link>
          <a href="#showcase" className="hover:text-[#18181B] transition-colors">
            Vitrin
          </a>
          <a href="#features" className="hover:text-[#18181B] transition-colors">
            Özellikler
          </a>
          <a href="#faq" className="hover:text-[#18181B] transition-colors">
            SSS
          </a>
          <ProjectLinks className="gap-6" linkClassName="hover:text-[#18181B]" />
        </div>

        {/* Shortcuts & Made with Love */}
        <div className="flex items-center gap-4 text-xs text-[#57534E]">
          <div className="hidden md:flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-[#FAF8F5] border border-[#D6D0C4] text-[#57534E] font-mono text-[11px]">
            <Keyboard className="w-3.5 h-3.5 text-[#FF4F00]" />
            <span>Ctrl + K</span>
          </div>
          <span>Geliştiriciler için özenle yapıldı</span>
        </div>
      </div>
    </footer>
  );
};
