"use client";
import React from "react";

export default function NavControls({ onPrev, onNext, prevDisabled, nextDisabled }: { onPrev: () => void; onNext: () => void; prevDisabled: boolean; nextDisabled: boolean; }) {
  return (
    <div className="absolute inset-0 flex items-center justify-between pointer-events-none px-4 md:px-8">
      <button
        onClick={onPrev}
        disabled={prevDisabled}
        aria-label="Previous slide"
        className="pointer-events-auto w-14 h-14 md:w-20 md:h-20 rounded-full flex items-center justify-center bg-black/20 hover:bg-black/50 text-white backdrop-blur-md border border-white/10 transition-all disabled:opacity-0 focus:outline-none"
      >
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-8 h-8 md:w-10 md:h-10 pr-1">
          <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5L8.25 12l7.5-7.5" />
        </svg>
      </button>

      <button
        onClick={onNext}
        disabled={nextDisabled}
        aria-label="Next slide"
        className="pointer-events-auto w-14 h-14 md:w-20 md:h-20 rounded-full flex items-center justify-center bg-black/20 hover:bg-black/50 text-white backdrop-blur-md border border-white/10 transition-all disabled:opacity-0 focus:outline-none"
      >
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-8 h-8 md:w-10 md:h-10 pl-1">
          <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" />
        </svg>
      </button>
    </div>
  );
}
