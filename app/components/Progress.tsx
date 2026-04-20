"use client";

export default function Progress({ index, total }: { index: number; total: number }) {
  return (
    <div className="w-full flex items-center justify-center gap-2">
      {Array.from({ length: total }).map((_, i) => (
        <div 
          key={i} 
          className={`h-1.5 md:h-1 flex-1 rounded-full overflow-hidden bg-white/20 transition-all duration-300 ${
            i === index ? "bg-white/40" : ""
          }`}
        >
          <div 
            className="h-full bg-white transition-all duration-500 ease-out"
            style={{ width: i <= index ? "100%" : "0%" }}
          />
        </div>
      ))}
    </div>
  );
}
