"use client";
import Image from "next/image";

type Props = {
  lines: string[];
  image?: string;
  isVisible?: boolean;
};

export default function Slide({ lines, image, isVisible }: Props) {
  return (
    <div className="relative w-full h-full flex items-end">
      {/* Background Image full screen */}
      {image && (
        <Image
          src={image}
          alt={lines[0] || "Cinematic Slide"}
          fill
          className="object-cover"
          priority
        />
      )}

      {/* Vignette Overlay (Dark bottom, transparent top & right) */}
      <div className="absolute inset-0 bg-gradient-to-t from-black via-black/60 to-transparent"></div>
      <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/40 to-transparent"></div>

      {/* Cinematic Text Content */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-24 md:px-32 lg:px-44 pb-24 md:pb-32 flex flex-col gap-4">
        {lines.map((l, i) => (
          <div
            key={i}
            className={`transition-all duration-1000 ease-out transform ${
              isVisible ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
            }`}
            style={{ transitionDelay: `${i * 150 + 200}ms` }}
          >
            {i === 0 ? (
              <h1 className="text-5xl md:text-7xl font-bold tracking-tighter text-white drop-shadow-xl font-sans uppercase">
                {l}
              </h1>
            ) : i === 1 ? (
              <h2 className="text-xl md:text-3xl font-light text-gray-300 uppercase tracking-widest mt-2 mb-4">
                {l}
              </h2>
            ) : (
              <p className="text-lg md:text-xl font-medium text-gray-200/90 leading-relaxed max-w-3xl border-l-2 border-primary pl-4 my-1">
                {l}
              </p>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
