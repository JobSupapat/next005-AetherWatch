"use client";

import React from "react";
import Link from "next/link"; // นำเข้า Link เพื่อเชื่อมโยงหน้า

export default function AetherDescription() {
    return (
        <div className="flex flex-col items-center lg:items-end text-center lg:text-right w-full max-w-[300px] relative z-10">

            {/* Description Text (Thin, minimal) */}
            <p className="text-zinc-400 text-xs lg:text-sm leading-loose mb-3 font-light tracking-[0.1em] uppercase">
                Experience the future. <br />
                Next-gen technology. <br />
                Seamless connectivity. <br />
                Redefine possible.
            </p>

            {/* Price Range */}
            <p className="text-[var(--aether-cyan)] text-xs mb-8 tracking-[0.2em] font-mono opacity-80">
                // 5000-25000 THB
            </p>

            {/* Cyber Button (อัปเกรดเป็น See Products + Link) */}
            <Link href="/products">
                <button className="relative group px-8 py-3 bg-transparent border border-[var(--aether-pink)] text-[var(--aether-pink)] text-xs uppercase tracking-[0.2em] font-medium overflow-hidden transition-all duration-300 hover:box-glow-pink">

                    {/* Background Hover Effect */}
                    <div className="absolute inset-0 bg-[var(--aether-pink)] translate-x-[-100%] group-hover:translate-x-0 transition-transform duration-300 ease-in-out -z-10" />

                    <span className="group-hover:text-white transition-colors duration-300 font-bold cursor-pointer">
                        See Products
                    </span>

                    {/* Tech Bracket effect on hover */}
                    <span className="absolute right-3 top-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 text-white transition-opacity duration-300 delay-100">
                        &gt;
                    </span>
                </button>
            </Link>

        </div>
    );
}