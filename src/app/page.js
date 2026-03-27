"use client";

import React from "react";
import AetherMainText from "@/components/hero/AetherMainText";
import AetherDescription from "@/components/hero/AetherDescription";
import AetherClockAsset from "@/components/hero/AetherClockAsset";
import BottomNavbar from "@/components/ui/BottomNavbar";
import CyberCircuitBg from "@/components/ui/CyberCircuitBg";

export default function Home() {
  return (
    // ปรับ h-screen เป็น min-h-screen ในมือถือ เพื่อรองรับเนื้อหาแนวตั้ง
    <div className="relative w-full min-h-screen lg:h-screen bg-[#02040a] overflow-x-hidden lg:overflow-hidden flex flex-col font-sans text-white selection:bg-[var(--aether-cyan)] selection:text-black">

      {/* --- CYBER BACKGROUND SYSTEM --- */}
      <div className="absolute inset-0 z-0 opacity-[0.1]" style={{ backgroundImage: 'radial-gradient(circle at center, var(--aether-cyan) 1px, transparent 1px)', backgroundSize: '40px 40px' }} />
      <div className="absolute inset-0 z-0 opacity-[0.05] hidden lg:block" style={{ backgroundImage: `linear-gradient(to right, var(--aether-cyan) 1px, transparent 1px), linear-gradient(to bottom, var(--aether-cyan) 1px, transparent 1px)`, backgroundSize: '100px 100px' }} />

      <CyberCircuitBg />

      {/* Center Ambient Glow (ปรับขนาดในมือถือให้เล็กลง) */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] lg:w-[600px] h-[300px] lg:h-[600px] bg-[var(--aether-cyan)]/15 rounded-full blur-[80px] lg:blur-[120px] pointer-events-none z-0" />

      {/* --- HUD SYSTEM ELEMENTS (ซ่อนในมือถือเพื่อความคลีน) --- */}
      <div className="absolute top-4 lg:top-6 right-4 lg:right-8 text-[8px] lg:text-[10px] text-[var(--aether-cyan)]/60 font-mono tracking-widest z-10 uppercase">
        Sys.On // Mobile_Mode
      </div>

      {/* --- HEADER LOGO (Responsive Size) --- */}
      <header className="absolute top-6 lg:top-8 left-6 lg:left-12 z-20 group scale-90 lg:scale-100 origin-left">
        <div className="relative p-2 pl-4">
          <div className="absolute top-0 left-0 w-4 h-full border-l-2 border-t-2 border-[var(--aether-pink)] box-glow-pink" />
          <div className="flex flex-col">
            <h2 className="text-[var(--aether-cyan)] text-glow-cyan text-3xl lg:text-4xl font-black tracking-[0.1em] uppercase leading-none group-hover:text-[var(--aether-pink)] transition-colors">
              Aether
            </h2>
            <div className="flex items-center gap-2 mt-1">
              <div className="w-8 lg:w-10 h-[1px] bg-[var(--aether-pink)] opacity-50" />
              <span className="text-[var(--aether-cyan)] text-glow-pink text-[10px] lg:text-xs font-thin tracking-[0.4em] lg:tracking-[0.6em] uppercase opacity-80">
                Watch
              </span>
            </div>
          </div>
        </div>
      </header>

      {/* --- MAIN CONTENT AREA --- */}
      {/* เปลี่ยนจาก flex-row เป็น flex-col ในมือถือ (lg:flex-row) */}
      <main className="relative z-10 flex-1 flex flex-col lg:flex-row items-center justify-between px-6 lg:px-24 w-full max-w-[1536px] mx-auto pt-32 lg:pt-0 pb-40 lg:pb-0 gap-12 lg:gap-0">

        {/* 1. Left Section (Main Text) - ในมือถือจะอยู่บนสุด */}
        <div className="w-full lg:flex-1 flex justify-center lg:justify-start order-2 lg:order-1 text-center lg:text-left">
          <AetherMainText />
        </div>

        {/* 2. Center Section (Watch Asset) - ในมือถือจะอยู่กลาง */}
        <div className="w-full lg:flex-[1.5] flex justify-center items-center relative order-1 lg:order-2 scale-75 lg:scale-100">
          <div className="relative w-[280px] lg:w-[350px] h-[350px] lg:h-[500px] flex items-center justify-center">
            {/* Target Reticle (ซ่อนในมือถือหรือปรับขนาด) */}
            <div className="absolute top-0 left-0 w-8 h-8 border-t border-l border-[var(--aether-cyan)]/40" />
            <div className="absolute top-0 right-0 w-8 h-8 border-t border-r border-[var(--aether-cyan)]/40" />
            <div className="absolute bottom-0 left-0 w-8 h-8 border-b border-l border-[var(--aether-cyan)]/40" />
            <div className="absolute bottom-0 right-0 w-8 h-8 border-b border-r border-[var(--aether-cyan)]/40" />

            <AetherClockAsset />
          </div>
        </div>

        {/* 3. Right Section (Description) - ในมือถือจะอยู่ล่างสุด */}
        <div className="w-full lg:flex-1 flex justify-center lg:justify-end order-3">
          <AetherDescription />
        </div>

      </main>

      {/* --- BOTTOM NAVIGATION --- */}
      {/* ในมือถือ BottomNavbar จะแสดงเป็น Hamburger ลอยที่มุมขวา */}
      <div className="fixed bottom-0 left-0 w-full z-[100]">
        <BottomNavbar />
      </div>

    </div>
  );
}