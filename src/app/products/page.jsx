"use client";

import React from "react";
import BottomNavbar from "@/components/ui/BottomNavbar";
import CyberCircuitBg from "@/components/ui/CyberCircuitBg";
import ProductCard from "@/components/hero/ProductCard";
import { motion } from "framer-motion";

export default function ProductsPage() {
    const products = [
        { id: "001", name: "Aether Phantom", price: "11,000", color: "cyan", img: "/aw-product-001_Nobg.png" },
        { id: "002", name: "Nebula Rose", price: "15,900", color: "pink", img: "/aw-product-003_Nobg.png" },
        { id: "003", name: "Aether Phantom 2", price: "13,500", color: "cyan", img: "/aw-product-002_Nobg.png" },
        { id: "004", name: "Nebula Rose 2", price: "17,900", color: "pink", img: "/aw-product-004_Nobg.png" },
        { id: "005", name: "Aether Phantom 3", price: "18,500", color: "cyan", img: "/aw-product-005_Nobg.png" },
        { id: "006", name: "Galaxy Strap", price: "5,000", color: "pink", img: "/aw-product-006_Nobg.png" },
        { id: "007", name: "Nova Horizon", price: "18,500", color: "cyan", img: "/aw-product-007_Nobg.png" },
        { id: "008", name: "Astral Pulsar", price: "9,000", color: "pink", img: "/aw-product-008_Nobg.png" },
        { id: "009", name: "Zenith Quasar", price: "20,000", color: "cyan", img: "/aw-product-009_Nobg.png" }
    ];

    return (
        <div className="relative w-full h-screen bg-[#02040a] overflow-hidden flex flex-col font-sans text-white">
            <div className="absolute inset-0 z-0 opacity-[0.1]" style={{ backgroundImage: 'radial-gradient(circle at center, var(--aether-cyan) 1px, transparent 1px)', backgroundSize: '40px 40px' }} />
            <CyberCircuitBg />

            <div className="fixed top-4 left-0 w-full z-50 flex justify-center px-4">
                <BottomNavbar isTop={true} />
            </div>

            <header className="relative z-10 pt-28 px-12 flex justify-between items-end shrink-0">
                <div className="border-l-2 border-[var(--aether-cyan)] pl-6">
                    <motion.h1
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-[var(--aether-cyan)] text-glow-cyan text-4xl font-black tracking-widest uppercase leading-none"
                    >
                        Showroom
                    </motion.h1>
                    <p className="text-zinc-500 text-[9px] mt-1 font-mono tracking-[0.3em] uppercase opacity-70">
                        Aether_Inventory // Multi_Sector_View
                    </p>
                </div>
                <div className="hidden md:block text-right opacity-20 font-mono text-[8px] tracking-[0.4em]">
                    DATA_STREAM: ACTIVE
                </div>
            </header>

            <main className="relative z-10 flex-1 overflow-y-auto px-12 pt-6 pb-20 no-scrollbar scroll-smooth">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12 max-w-[1400px] mx-auto">
                    {products.map((item, index) => (
                        <motion.div
                            key={item.id}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: "-50px" }}
                            transition={{ duration: 0.5, delay: (index % 3) * 0.1, ease: "easeOut" }}
                        >
                            <ProductCard product={item} />
                        </motion.div>
                    ))}
                </div>
            </main>

            <style jsx global>{`
                .no-scrollbar::-webkit-scrollbar { display: none; }
                .no-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
            `}</style>
        </div>
    );
}