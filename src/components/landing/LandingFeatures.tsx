"use client";

import React from "react";
import {
  Sparkles,
  Layers,
  Command,
  Play,
  ShieldCheck,
  Share2,
  Download,
  Eye,
} from "lucide-react";

interface FeatureItem {
  icon: React.ReactNode;
  title: string;
  desc: string;
  tag?: string;
}

const FEATURES: FeatureItem[] = [
  {
    icon: <Download className="w-5 h-5 text-[#FF4F00]" />,
    title: "4K Ultra-HD & Vektör SVG",
    desc: "Bulanıklığa son. 1x, 2x ve 4K retina çözünürlüğünde PNG, ölçeklenebilir SVG ve çoklu slaytlar için tek tıkla toplu ZIP indirme desteği.",
    tag: "Yüksek Çözünürlük",
  },
  {
    icon: <Eye className="w-5 h-5 text-purple-600" />,
    title: "3D Perspektif & Eğim",
    desc: "X ve Y eksenlerinde gerçekçi 3D derinlik açısı verin. Otomatik dinamik gölgeler ile kartlarınızı düz tasarımlardan ayırın.",
    tag: "3D Derinlik",
  },
  {
    icon: <Layers className="w-5 h-5 text-cyan-600" />,
    title: "Çoklu Carousel Slaytları",
    desc: "LinkedIn ve Instagram için çoklu slayt akışları tasarlayın. Slaytları yeniden sıralayın, çoğaltın ve her slaytta farklı modlar kullanın.",
    tag: "Çoklu İçerik",
  },
  {
    icon: <Command className="w-5 h-5 text-amber-600" />,
    title: "Komut Paleti (Ctrl + K)",
    desc: "Klavyeden elinizi kaldırmadan tüm temalara, formatlara, export seçeneklerine ve kısayollara anında arayarak ulaşın.",
    tag: "Hızlı İş Akışı",
  },
  {
    icon: <Play className="w-5 h-5 text-pink-600" />,
    title: "Daktilo (Typewriter) Akışı",
    desc: "Kodunuzu harf harf canlı yazdıran daktilo animasyonunu tek tıkla başlatın. Sunum modunda etkileşimli gösterimler yapın.",
    tag: "Canlı Animasyon",
  },
  {
    icon: <Sparkles className="w-5 h-5 text-[#FF4F00]" />,
    title: "Özel Marka Logosu & Filigran",
    desc: "Kendi PNG/SVG logonuzu yükleyin, 4 köşeden birine konumlandırın, boyut ve opaklık ayarlarıyla kişisel imzanızı atın.",
    tag: "Markalaşma",
  },
  {
    icon: <Share2 className="w-5 h-5 text-blue-600" />,
    title: "Sosyal Medya Hazır Boyutları",
    desc: "Twitter (16:9), Instagram Story (9:16), Instagram Kare (1:1), LinkedIn Banner ve YouTube Thumbnail oranlarına tek tıkla uyarlayın.",
    tag: "Çoklu Platform",
  },
  {
    icon: <ShieldCheck className="w-5 h-5 text-teal-600" />,
    title: "%100 İstemci Taraflı & Güvenli",
    desc: "Yazdığınız kodlar, API anahtarları veya logolar hiçbir sunucuya iletilmez. Her şey yerel tarayıcınızda işlenir ve otomatik saklanır.",
    tag: "Tam Gizlilik",
  },
];

export const LandingFeatures: React.FC = () => {
  return (
    <section id="features" className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto mb-16">
        <span className="text-xs font-semibold uppercase tracking-wider text-[#FF4F00] bg-[#FF4F00]/10 px-3 py-1 rounded-full border border-[#FF4F00]/25 font-mono">
          Güçlü Özellikler
        </span>
        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#18181B] tracking-tight mt-4 mb-4">
          Geliştiricilerin İhtiyaç Duyduğu <br />
          <span className="text-[#FF4F00] font-mono">
            Tüm İnce Ayarlar Tek Çatıda
          </span>
        </h2>
        <p className="text-[#57534E] text-sm sm:text-base">
          Karmaşık grafik programlarına ihtiyaç duymadan, saniyeler içinde profesyonel ve yüksek etkileşimli içerikler hazırlayın.
        </p>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {FEATURES.map((f, idx) => (
          <div
            key={idx}
            className="group relative rounded-2xl bg-[#FAF8F5]/60 hover:bg-[#FAF8F5] border border-[#D6D0C4] hover:border-[#FF4F00]/40 p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-[#FF4F00]/10 flex flex-col justify-between"
          >
            <div>
              {/* Icon & Tag */}
              <div className="flex items-center justify-between mb-4">
                <div className="w-10 h-10 rounded-xl bg-[#EAE5DC]/80 border border-[#D6D0C4] flex items-center justify-center group-hover:scale-110 group-hover:border-[#FF4F00]/50 transition-all">
                  {f.icon}
                </div>
                {f.tag && (
                  <span className="text-[10px] font-medium font-mono text-[#57534E] bg-[#EAE5DC]/60 px-2 py-0.5 rounded-md border border-[#D6D0C4]">
                    {f.tag}
                  </span>
                )}
              </div>

              {/* Title */}
              <h3 className="text-base font-bold text-[#18181B] mb-2 group-hover:text-[#FF4F00] transition-colors">
                {f.title}
              </h3>

              {/* Description */}
              <p className="text-xs sm:text-sm text-[#57534E] leading-relaxed">
                {f.desc}
              </p>
            </div>

            {/* Micro Indicator Line */}
            <div className="w-8 h-0.5 bg-[#EAE5DC] group-hover:bg-[#FF4F00] group-hover:w-full transition-all duration-300 mt-5 rounded-full" />
          </div>
        ))}
      </div>
    </section>
  );
};
