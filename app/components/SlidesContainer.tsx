"use client";
import { useEffect, useState } from "react";
import Slide from "./Slide";
import NavControls from "./NavControls";
import Progress from "./Progress";

const slides = [
  { 
    lines: ["Wolverine: Origins", "Oral Presentation", "Favorite Movie"], 
    image: "/wolverine01.jpg" 
  },
  { 
    lines: ["The Beginning", "Boy named James", "Brother Victor", "Different powers", "The Truth", "Problems"], 
    image: "/wolverine10.jpg" 
  },
  { 
    lines: ["The Plot", "Soldiers in wars", "Stryker's mission", "Living with girlfriend", "Love"], 
    image: "/wolverine33.jpg" 
  },
  { 
    lines: ["The Betrayal", "Victor returns", "No more peace", "Revenge", "Metal Claws", "Escape"], 
    image: "/wolverine33.jpg" 
  },
  { 
    lines: ["The Ending", "Final fight", "Action scenes", "Lost memory", "Sad ending"], 
    image: "/wolverine41.jpg" 
  },
  { 
    lines: ["Closing", "Exciting", "Emotional", "Thank you!"], 
    image: "/wolverine01.jpg" 
  },
];

export default function SlidesContainer() {
  const total = slides.length;
  const [index, setIndex] = useState(0);

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.key === "ArrowRight") next();
      if (e.key === "ArrowLeft") prev();
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [index, total]);

  function prev() {
    setIndex((i) => Math.max(0, i - 1));
  }

  function next() {
    setIndex((i) => Math.min(total - 1, i + 1));
  }

  return (
    <div className="w-full h-full relative bg-black flex items-center justify-center overflow-hidden">
      {/* Slides Backgrounds and Overlays */}
      <div className="absolute inset-0">
        {slides.map((s, i) => (
          <div
            key={i}
            className="absolute inset-0 w-full h-full transition-opacity duration-1000 ease-in-out"
            style={{
              opacity: index === i ? 1 : 0,
              pointerEvents: index === i ? "auto" : "none",
              zIndex: index === i ? 10 : 0
            }}
          >
            <Slide lines={s.lines} image={s.image} isVisible={index === i} />
          </div>
        ))}
      </div>

      {/* Persistent UI Overlay */}
      <div className="absolute inset-0 z-50 pointer-events-none flex flex-col justify-end pb-8 px-8">
        <div className="w-full max-w-7xl mx-auto flex flex-col gap-6 pointer-events-auto">
          <Progress index={index} total={total} />
        </div>
      </div>
      
      <div className="absolute inset-0 z-40 pointer-events-none">
        <NavControls onPrev={prev} onNext={next} prevDisabled={index === 0} nextDisabled={index === total - 1} />
      </div>
    </div>
  );
}
