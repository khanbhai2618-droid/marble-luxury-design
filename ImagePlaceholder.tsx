import { Camera } from "lucide-react";

interface ImagePlaceholderProps {
  filename: string;
  label?: string;
  className?: string;
  aspectClass?: string;
}

export function ImagePlaceholder({ filename, label, className = "", aspectClass = "aspect-[4/5]" }: ImagePlaceholderProps) {
  return (
    <div
      className={`${aspectClass} ${className} flex flex-col items-center justify-center bg-[#0f0f0f] border-2 border-dashed border-primary/40 relative overflow-hidden group`}
    >
      <div className="absolute inset-0 marble-texture opacity-5"></div>
      <div className="relative z-10 flex flex-col items-center gap-4 p-6 text-center">
        <div className="w-14 h-14 rounded-full border border-primary/40 flex items-center justify-center">
          <Camera size={24} className="text-primary opacity-60" />
        </div>
        <div>
          <p className="text-primary/80 text-xs uppercase tracking-[0.2em] mb-1">Upload Your Photo Here</p>
          {label && (
            <p className="text-foreground/60 text-xs mb-3 font-light">{label}</p>
          )}
          <div className="bg-background/60 border border-primary/20 rounded px-3 py-2">
            <p className="text-muted-foreground text-[10px] font-mono leading-relaxed">
              Replace the file at:<br />
              <span className="text-primary/70">src/assets/images/</span>
              <span className="text-foreground/80">{filename}</span>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
