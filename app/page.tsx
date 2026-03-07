"use client";

import React, { useState, useEffect } from "react";

const Hero: React.FC = () => {
  return (
    <section className="relative min-h-screen w-full bg-[#0a0a0a] flex flex-col items-center justify-center overflow-hidden px-6 py-20">
      {/* 1. Subtle Grid Background */}
      <div
        className="absolute inset-0 z-0 opacity-20 pointer-events-none"
        style={{
          backgroundImage: `linear-gradient(#333 1px, transparent 1px), linear-gradient(90deg, #333 1px, transparent 1px)`,
          backgroundSize: "50px 50px",
        }}
      ></div>

      {/* 2. Brand Logo / Menu */}
      <nav className="absolute top-8 left-8 z-20 flex items-center gap-3">
        <div className="w-12 h-12 rounded-full bg-white/5 flex flex-col items-center justify-center border border-white/10 cursor-pointer hover:bg-white/10 transition-colors">
          <div className="w-5 h-[1.5px] bg-white mb-1"></div>
          <div className="w-5 h-[1.5px] bg-white"></div>
        </div>
      </nav>

      <div className="relative z-10 flex flex-col items-center max-w-5xl w-full">
        {/* 3. Circular Profile with Gradient Background */}
        {/* Updated Image Container: Squircle Style with Animated Gradient Border */}
        <div className="relative mb-10 group">
          {/* 1. The Animated Gradient "Glow" behind the image */}
          <div className="absolute -inset-1 rounded-[60px] bg-gradient-to-r from-cyan-500 via-purple-500 to-lime-400 opacity-40 blur-xl group-hover:opacity-75 transition duration-1000 group-hover:duration-200 animate-gradient-x"></div>

          {/* 2. The Main Image Container (Squircle Shape) */}
          <div className="relative w-44 h-44 md:w-80 md:h-80 bg-[#111] p-[2px] rounded-[60px] overflow-hidden shadow-2xl">
            {/* The actual Squircle border effect */}
            <div className="absolute inset-0 bg-gradient-to-tr from-white/20 to-transparent"></div>

            {/* The Developer Image */}
            <div className="relative w-full h-full rounded-[58px] overflow-hidden bg-[#0a0a0a]">
              <img
                src="/images/my_photo.png"
                alt="Jayanta Biswas"
                className="w-full h-full object-cover scale-105 group-hover:scale-110 transition-transform duration-500"
              />
            </div>
          </div>
        </div>

        {/* 4. Text Content */}
        <div className="text-center space-y-6">
          <h1 className="text-4xl md:text-7xl font-bold text-white tracking-tight">
            Hey, It’s Manokaran kumar.
          </h1>
          <h2 className="text-3xl md:text-6xl font-semibold text-white/90">
            Python <span className="text-white">& AI Developer</span>
          </h2>

          <div className="pt-4 space-y-2">
            <p className="text-gray-400 text-base md:text-xl max-w-2xl mx-auto leading-relaxed">
              I’ve been working as a{" "}
              <span className="text-white font-semibold">
                python & AI developer
              </span>{" "}
              for 2 years.
            </p>
            <p className="text-gray-400 text-base md:text-xl font-light">
              I am based on{" "}
              <span className="text-white font-semibold underline underline-offset-4 decoration-white/20">
                Chennai
              </span>
              .
            </p>
          </div>
        </div>

        {/* 5. Modern CTA Button */}
        <button className="mt-12 bg-[#e1ff3b] hover:bg-[#c9e62e] text-black font-extrabold py-5 px-14 rounded-sm transition-all transform hover:scale-105 active:scale-95 shadow-[0_10px_30px_rgba(225,255,59,0.2)] uppercase tracking-wider text-sm">
          Hire me
        </button>
      </div>
      {/* "Under Progress" Flap - Top Right Corner */}
      <div className="absolute top-0 right-0 overflow-hidden w-40 h-40 z-50 pointer-events-none">
        <div className="bg-[#d9ff00] text-black font-black text-[10px] uppercase tracking-[0.2em] py-1.5 w-[180px] text-center absolute top-8 -right-12 rotate-45 shadow-xl border-y border-black/10">
          <span className="inline-block animate-pulse">●</span> Dev In Progress
        </div>
      </div>

      {/* Optional: Subtle Status Badge under the Name */}
      <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 mt-4 animate-fade-in">
        <div className="w-2 h-2 rounded-full bg-[#d9ff00] animate-ping"></div>
        <span className="text-[10px] text-gray-400 font-bold uppercase tracking-widest">
          System v2.0 Under Development
        </span>
      </div>
    </section>
  );
};

export default Hero;
