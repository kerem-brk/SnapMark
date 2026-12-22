import { Heart } from "lucide-react";

/** Kaynak kod ve bağış bağlantıları. Renk ve boşluk çağıran yerden gelir. */
export function ProjectLinks({ className = "", linkClassName = "" }: { className?: string; linkClassName?: string }) {
  const link = `inline-flex items-center gap-1 whitespace-nowrap transition-colors ${linkClassName}`;
  return (
    <span className={`inline-flex items-center gap-3 ${className}`}>
      <a href="https://github.com/kerem-brk/SnapMark" target="_blank" rel="noopener noreferrer" className={link}>
        GitHub
      </a>
      <a href="https://github.com/sponsors/kerem-brk" target="_blank" rel="noopener noreferrer" className={link}>
        <Heart className="w-3 h-3" aria-hidden="true" />
        Destekle
      </a>
    </span>
  );
}
