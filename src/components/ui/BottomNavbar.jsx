"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";

export default function BottomNavbar({ isTop = false }) {
    const pathname = usePathname();
    const [isOpen, setIsOpen] = useState(false); // State สำหรับเปิด/ปิด Hamburger

    const cyberShape = 'polygon(20px 0, calc(100% - 50px) 0, 100% 50px, 100% calc(100% - 15px), calc(100% - 15px) 100%, 30px 100%, 0 calc(100% - 30px), 0 20px)';
    const isActive = (path) => pathname === path;

    const navLinks = [
        { name: "Home", path: "/" },
        { name: "Products", path: "/products" },
        { name: "Order", path: "/order" },
    ];

    return (
        <>
            {/* --- DESKTOP VIEW (โครงสร้างเดิมที่ Director ชอบ) --- */}
            <nav className={`hidden md:block z-50 w-full max-w-[800px] h-[90px] mx-auto ${isTop ? 'relative' : 'absolute bottom-16 left-1/2 -translate-x-1/2'}`}>
                <div className="absolute inset-0 bg-[var(--aether-cyan)]/30" style={{ clipPath: cyberShape }}>
                    <div className="absolute inset-[1px] bg-[#02040a]" style={{ clipPath: cyberShape }} />
                </div>
                <div className="absolute inset-[6px] bg-[var(--aether-cyan)] box-glow-cyan" style={{ clipPath: cyberShape }}>
                    <div className="absolute inset-[1px] bg-[#02040a]/70 backdrop-blur-sm" style={{ clipPath: cyberShape }} />
                    <div className="absolute inset-0 flex items-center justify-between px-12">
                        <ul className="flex justify-center items-center gap-16 text-sm font-light tracking-[0.2em] uppercase w-full">
                            {navLinks.map((link) => (
                                <Link key={link.path} href={link.path} className="relative flex items-center justify-center group shrink-0">
                                    {isActive(link.path) && <span className="absolute -left-5 text-[var(--aether-pink)] font-bold drop-shadow-[0_0_8px_var(--aether-pink)]">]</span>}
                                    <span className={isActive(link.path) ? 'text-[var(--aether-pink)] text-glow-pink font-bold' : 'text-zinc-400 hover:text-[var(--aether-cyan)]'}>{link.name}</span>
                                    {isActive(link.path) && <span className="absolute -right-5 text-[var(--aether-pink)] font-bold drop-shadow-[0_0_8px_var(--aether-pink)]">[</span>}
                                </Link>
                            ))}
                        </ul>
                    </div>
                </div>
            </nav>

            {/* --- MOBILE HAMBURGER BUTTON --- */}
            <div className="md:hidden fixed bottom-10 right-6 z-[100]">
                <button
                    onClick={() => setIsOpen(!isOpen)}
                    className="w-16 h-16 bg-[#02040a] border-2 border-[var(--aether-cyan)] flex items-center justify-center box-glow-cyan relative"
                    style={{ clipPath: 'polygon(0 0, 100% 0, 100% 70%, 70% 100%, 0 100%)' }}
                >
                    <div className="space-y-1.5 flex flex-col items-end">
                        <motion.div animate={{ rotate: isOpen ? 45 : 0, y: isOpen ? 8 : 0 }} className="w-8 h-[2px] bg-[var(--aether-cyan)]" />
                        <motion.div animate={{ opacity: isOpen ? 0 : 1 }} className="w-5 h-[2px] bg-[var(--aether-pink)]" />
                        <motion.div animate={{ rotate: isOpen ? -45 : 0, y: isOpen ? -8 : 0, width: isOpen ? 32 : 20 }} className="w-5 h-[2px] bg-[var(--aether-cyan)]" />
                    </div>
                </button>
            </div>

            {/* --- MOBILE FULLSCREEN MENU OVERLAY --- */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, clipPath: 'circle(0% at 90% 90%)' }}
                        animate={{ opacity: 1, clipPath: 'circle(150% at 90% 90%)' }}
                        exit={{ opacity: 0, clipPath: 'circle(0% at 90% 90%)' }}
                        className="fixed inset-0 bg-[#02040a]/95 backdrop-blur-xl z-[90] flex flex-col items-center justify-center"
                    >
                        {/* Decorative Grid In Menu */}
                        <div className="absolute inset-0 opacity-10 pointer-events-none" style={{ backgroundImage: 'radial-gradient(var(--aether-cyan) 1px, transparent 1px)', backgroundSize: '30px 30px' }} />

                        <div className="space-y-10 text-center">
                            <p className="text-[var(--aether-cyan)] font-mono text-[10px] tracking-[1em] mb-4 opacity-50">SYSTEM_ACCESS</p>
                            {navLinks.map((link, i) => (
                                <motion.div
                                    key={link.path}
                                    initial={{ x: 50, opacity: 0 }}
                                    animate={{ x: 0, opacity: 1 }}
                                    transition={{ delay: i * 0.1 }}
                                >
                                    <Link
                                        href={link.path}
                                        onClick={() => setIsOpen(false)}
                                        className={`text-4xl font-black uppercase tracking-[0.2em] block ${isActive(link.path) ? 'text-[var(--aether-pink)] text-glow-pink' : 'text-zinc-500'}`}
                                    >
                                        {link.name}
                                    </Link>
                                </motion.div>
                            ))}
                        </div>

                        {/* Close Label */}
                        <p className="absolute bottom-10 font-mono text-[8px] text-zinc-600 tracking-widest uppercase">
                            Touch_Background_To_Abort_Command
                        </p>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
}