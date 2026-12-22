"use client";

import { useEffect } from "react";
import Link from "next/link";
import { Camera, Home, RefreshCw } from "lucide-react";

export default function ErrorPage({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div role="alert" className="min-h-screen bg-[#050508] text-white flex flex-col items-center justify-center p-4 relative overflow-hidden select-none">
      <div
        className="absolute inset-0 pointer-events-none opacity-40"
        style={{ background: "radial-gradient(circle at 50% 40%, rgba(255, 79, 0, 0.12) 0%, transparent 65%)" }}
      />
      <div className="relative z-10 max-w-md w-full text-center space-y-6">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-neutral-900/80 border border-neutral-800 text-xs font-mono text-orange-400">
          <Camera className="w-3.5 h-3.5 text-[#FF4F00]" />
          <span>BEKLENMEYEN HATA</span>
        </div>
        <div className="space-y-2">
          <h1 className="text-xl sm:text-2xl font-semibold text-neutral-200">Bir şeyler ters gitti</h1>
          <p className="text-sm text-neutral-400 leading-relaxed max-w-sm mx-auto">Sayfa beklenmedik bir hatayla karşılaştı. Tarayıcındaki verilerin güvende, tekrar deneyebilirsin.</p>
          {error.digest && <p className="select-text text-xs font-mono text-neutral-500">Hata kodu: {error.digest}</p>}
        </div>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
          <button
            type="button"
            onClick={() => reset()}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-[#FF4F00] hover:bg-[#e04500] text-white text-sm font-semibold shadow-lg shadow-orange-500/20 transition-all cursor-pointer"
          >
            <RefreshCw className="w-4 h-4" />
            <span>Tekrar dene</span>
          </button>
          <Link
            href="/"
            onClick={() => reset()}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-neutral-900 hover:bg-neutral-800 text-neutral-300 hover:text-white border border-neutral-800 text-sm font-medium transition-all cursor-pointer"
          >
            <Home className="w-4 h-4" />
            <span>Ana Sayfa</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
