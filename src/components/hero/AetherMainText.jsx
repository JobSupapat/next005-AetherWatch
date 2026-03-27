"use client";

export default function AetherMainText() {
    return (
        <div className="flex flex-col relative z-10 pl-6 border-l border-[var(--aether-cyan)]/30">

            {/* Tech Decorative Dot */}
            <div className="absolute top-0 -left-[2.5px] w-[4px] h-[12px] bg-[var(--aether-cyan)] box-glow-cyan"></div>

            {/* AETHER WATCH (Thin & Glowing) */}
            <h1 className="text-5xl lg:text-7xl font-thin text-[var(--aether-cyan)] text-glow-cyan leading-[1.1] tracking-[0.15em] mb-6 uppercase">
                Aether <br />
                Watch
            </h1>

            {/* PRECISION IN EVERY LINK (White, Very Thin) */}
            <h2 className="text-white text-lg lg:text-2xl font-light tracking-[0.25em] uppercase mb-3 opacity-90">
                Precision <br />
                In Every Link
            </h2>

            {/* Elevate Your Reality (Cyan Normal) */}
            <p className="text-[var(--aether-cyan)] text-sm lg:text-base font-light tracking-[0.2em] uppercase opacity-80">
                Elevate Your Reality
            </p>

            {/* Cyberpunk Tech Bar (เส้นตกแต่งใต้ข้อความ) */}
            <div className="mt-8 flex items-center gap-2 opacity-50">
                <div className="w-8 h-[1px] bg-[var(--aether-cyan)]" />
                <div className="w-2 h-[1px] bg-[var(--aether-cyan)]" />
                <div className="w-1 h-[1px] bg-[var(--aether-cyan)]" />
            </div>

        </div>
    );
}