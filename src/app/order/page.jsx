"use client";

import React, { useState, Suspense } from "react";
import BottomNavbar from "@/components/ui/BottomNavbar";
import CyberCircuitBg from "@/components/ui/CyberCircuitBg";
import { motion } from "framer-motion";
import { useSearchParams } from "next/navigation";
import Link from "next/link";

function OrderContent() {
    const searchParams = useSearchParams();
    const productId = searchParams.get("id");
    const [isConfirmed, setIsConfirmed] = useState(false);

    const allProductsData = {
        "001": { name: "Aether Phantom", price: "฿11,000.00", weight: "106 g", dim: "51.9 × 48.8 × 16.9 mm", material: "Resin / Stainless Steel", strap: "Durable Silicone", color: "cyan" },
        "002": { name: "Nebula Rose", price: "฿15,900.00", weight: "98 g", dim: "45.0 × 42.0 × 12.5 mm", material: "Titanium / Carbon Fiber", strap: "Premium Fluoroelastomer", color: "pink" },
        "003": { name: "Aether Phantom 2", price: "฿13,500.00", weight: "120 g", dim: "53.0 × 50.0 × 18.0 mm", material: "Forged Carbon / Sapphire Glass", strap: "Tactical Nylon Fiber", color: "cyan" },
        "004": { name: "Nebula Rose 2", price: "฿17,900.00", weight: "98 g", dim: "45.0 × 42.0 × 12.5 mm", material: "Titanium / Carbon Fiber", strap: "Premium Fluoroelastomer", color: "pink" },
        "005": { name: "Aether Phantom 3", price: "฿18,500.00", weight: "120 g", dim: "53.0 × 50.0 × 18.0 mm", material: "Forged Carbon / Sapphire Glass", strap: "Tactical Nylon Fiber", color: "cyan" },
        "006": { name: "Galaxy Strap", price: "฿5,000.00", weight: "20 g", dim: "120.0 × 25.0 mm", material: "Tactical Nylon Fiber", strap: "Tactical Nylon Fiber", color: "pink" },
        "007": { name: "Nova Horizon", price: "฿18,500.00", weight: "20 g", dim: "65.0 × 25.0 mm", material: "Forged Carbon / Sapphire Glass", strap: "-", color: "cyan" },
        "008": { name: "Astral Pulsar", price: "฿9,000.00", weight: "120 g", dim: "55.0 × 55.0 mm", material: "Forged Carbon / Sapphire Glass", strap: "-", color: "pink" },
        "009": { name: "Zenith Quasar", price: "฿20,000.00", weight: "350 g", dim: "1050.0 × 75.0 mm", material: "Forged Carbon / Sapphire Glass", strap: "-", color: "cyan" },
    };

    const selectedProduct = allProductsData[productId];

    return (
        <main className="relative z-10 flex-1 flex flex-col lg:flex-row items-center justify-center px-6 lg:px-20 pt-32 pb-40 lg:py-24 gap-10 lg:gap-12">

            {/* 1. Left Section: Order Review */}
            <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="w-full lg:flex-1 max-w-[550px] border-2 border-white/10 bg-[#050505]/95 backdrop-blur-xl p-8 lg:p-10 relative shadow-2xl"
                style={{ clipPath: 'polygon(0 0, 92% 0, 100% 8%, 100% 100%, 8% 100%, 0 92%)' }}
            >
                <div className="absolute top-0 right-10 w-[2px] h-10 bg-[var(--aether-cyan)] box-glow-cyan" />
                <h2 className="text-[var(--aether-cyan)] text-[10px] lg:text-sm font-mono tracking-[0.3em] uppercase mb-6 lg:mb-8 font-bold">
                    {"//"} INVOICE_VERIFICATION
                </h2>

                {selectedProduct ? (
                    <>
                        <div className="space-y-6 lg:space-y-8 border-b-2 border-white/10 pb-6 lg:pb-8">
                            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                                <div>
                                    <h3 className={`text-2xl lg:text-4xl font-black tracking-widest uppercase ${selectedProduct.color === 'pink' ? 'text-[var(--aether-pink)] text-glow-pink' : 'text-[var(--aether-cyan)] text-glow-cyan'}`}>
                                        {selectedProduct.name}
                                    </h3>
                                    <p className="text-xs text-zinc-400 font-mono mt-1 lg:mt-2 tracking-wider uppercase">UNIT_ID: #AW-{productId}</p>
                                </div>
                                <span className="text-xl lg:text-2xl font-bold tracking-tighter">{selectedProduct.price}</span>
                            </div>
                        </div>
                        <div className="pt-8 lg:pt-10 flex justify-between items-center">
                            <span className="text-[10px] lg:text-xs font-mono text-zinc-400 uppercase tracking-widest font-bold">Total_Amount:</span>
                            <span className={`text-3xl lg:text-5xl font-black uppercase tracking-tight ${selectedProduct.color === 'pink' ? 'text-[var(--aether-pink)] text-glow-pink' : 'text-[var(--aether-cyan)] text-glow-cyan'}`}>
                                {selectedProduct.price}
                            </span>
                        </div>
                    </>
                ) : (
                    <div className="py-16 lg:py-24 text-center border-2 border-dashed border-white/10 rounded-sm">
                        <p className="text-zinc-500 font-mono text-base lg:text-lg tracking-widest uppercase">[ No_Product_Selected ]</p>
                        <Link href="/products">
                            <button className="mt-8 text-[var(--aether-cyan)] text-xs font-bold tracking-[0.5em] uppercase hover:underline">{" > "} Go_to_Showroom</button>
                        </Link>
                    </div>
                )}
            </motion.div>

            {/* 2. Right Section: Auth Form */}
            <motion.div className={`w-full lg:flex-1 max-w-[550px] transition-opacity duration-700 ${!selectedProduct ? 'opacity-20 pointer-events-none' : 'opacity-100'}`}>
                <div className="border-l-4 border-[var(--aether-pink)] pl-6 lg:pl-8 mb-8 lg:mb-12">
                    <h2 className="text-[var(--aether-pink)] text-[10px] lg:text-sm font-mono tracking-[0.4em] uppercase font-bold opacity-70">Auth_Required</h2>
                    <h1 className="text-3xl lg:text-5xl font-black tracking-widest uppercase mt-2 text-glow-pink">Delivery_Auth</h1>
                </div>
                <div className="space-y-6 lg:space-y-8">
                    <input type="text" placeholder="ENTER FULL NAME" className="w-full bg-white/5 border-2 border-white/10 p-4 lg:p-6 text-sm lg:text-base font-bold tracking-widest focus:border-[var(--aether-cyan)] outline-none text-[var(--aether-cyan)]" />
                    <textarea placeholder="SHIPPING ADDRESS..." rows="3" className="w-full bg-white/5 border-2 border-white/10 p-4 lg:p-6 text-sm lg:text-base font-bold tracking-widest focus:border-[var(--aether-cyan)] outline-none text-[var(--aether-cyan)] resize-none" />
                </div>
                <motion.button
                    whileTap={{ scale: 0.98 }}
                    onClick={() => setIsConfirmed(true)}
                    className={`w-full py-6 lg:py-8 mt-10 lg:mt-12 font-black tracking-[0.6em] text-xs lg:text-sm uppercase shadow-2xl transition-all ${isConfirmed ? 'bg-green-500 text-white' : 'bg-[var(--aether-pink)] text-black box-glow-pink hover:bg-white hover:text-black'}`}
                >
                    {isConfirmed ? 'CONFIRMATION_SUCCESS' : 'AUTHORIZE_PURCHASE'}
                </motion.button>
            </motion.div>
        </main>
    );
}

export default function OrderPage() {
    return (
        <div className="relative w-full min-h-screen lg:h-screen bg-[#02040a] overflow-x-hidden overflow-y-auto lg:overflow-hidden flex flex-col font-sans text-white no-scrollbar">
            <div className="absolute inset-0 z-0 opacity-[0.15]" style={{ backgroundImage: 'radial-gradient(circle at center, var(--aether-cyan) 1.5px, transparent 1.5px)', backgroundSize: '50px 50px' }} />
            <CyberCircuitBg />
            <div className="fixed top-6 left-0 w-full z-50 flex justify-center px-4">
                <BottomNavbar isTop={true} />
            </div>
            <Suspense fallback={<div className="flex-1 flex items-center justify-center font-mono text-[var(--aether-cyan)] animate-pulse">LOADING_ENCRYPTION...</div>}>
                <OrderContent />
            </Suspense>
        </div>
    );
}