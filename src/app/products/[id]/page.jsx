"use client";

import React from "react";
import BottomNavbar from "@/components/ui/BottomNavbar";
import CyberCircuitBg from "@/components/ui/CyberCircuitBg";
import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { useParams } from "next/navigation";

export default function ProductDetailPage() {
    const params = useParams();
    const productId = params.id;

    const allProductsData = {
        "001": { name: "Aether Phantom", price: "฿11,000.00", weight: "106 g", dim: "51.9 × 48.8 × 16.9 mm", material: "Resin / Stainless Steel", strap: "Durable Silicone", color: "cyan", img: "/aw-product-001_Nobg.png" },
        "002": { name: "Nebula Rose", price: "฿15,900.00", weight: "98 g", dim: "45.0 × 42.0 × 12.5 mm", material: "Titanium / Carbon Fiber", strap: "Premium Fluoroelastomer", color: "pink", img: "/aw-product-003_Nobg.png" },
        "003": { name: "Aether Phantom 2", price: "฿13,500.00", weight: "120 g", dim: "53.0 × 50.0 × 18.0 mm", material: "Forged Carbon / Sapphire Glass", strap: "Tactical Nylon Fiber", color: "cyan", img: "/aw-product-002_Nobg.png" },
        "004": { name: "Nebula Rose 2", price: "฿17,900.00", weight: "98 g", dim: "45.0 × 42.0 × 12.5 mm", material: "Titanium / Carbon Fiber", strap: "Premium Fluoroelastomer", color: "pink", img: "/aw-product-004_Nobg.png" },
        "005": { name: "Aether Phantom 3", price: "฿18,500.00", weight: "120 g", dim: "53.0 × 50.0 × 18.0 mm", material: "Forged Carbon / Sapphire Glass", strap: "Tactical Nylon Fiber", color: "cyan", img: "/aw-product-005_Nobg.png" },
        "006": { name: "Galaxy Strap", price: "฿5,000.00", weight: "20 g", dim: "120.0 × 25.0 mm", material: "Tactical Nylon Fiber", strap: "Tactical Nylon Fiber", color: "pink", img: "/aw-product-006_Nobg.png" },
        "007": { name: "Nova Horizon", price: "฿18,500.00", weight: "20 g", dim: "65.0 × 25.0 mm", material: "Forged Carbon / Sapphire Glass", strap: "-", color: "cyan", img: "/aw-product-007_Nobg.png" },
        "008": { name: "Astral Pulsar", price: "฿9,000.00", weight: "120 g", dim: "55.0 × 55.0 mm", material: "Forged Carbon / Sapphire Glass", strap: "-", color: "pink", img: "/aw-product-008_Nobg.png" },
        "009": { name: "Zenith Quasar", price: "฿20,000.00", weight: "350 g", dim: "1050.0 × 75.0 mm", material: "Forged Carbon / Sapphire Glass", strap: "-", color: "cyan", img: "/aw-product-009_Nobg.png" },
    };

    const currentProduct = allProductsData[productId] || allProductsData["001"];

    const specs = [
        { label: "Price", value: currentProduct.price, highlight: true },
        { label: "Weight", value: currentProduct.weight },
        { label: "Dimensions", value: currentProduct.dim },
        { label: "Materials", value: currentProduct.material },
        { label: "Strap", value: currentProduct.strap },
    ];

    return (
        <div className="relative w-full min-h-screen lg:h-screen bg-[#02040a] overflow-x-hidden overflow-y-auto lg:overflow-hidden flex flex-col font-sans text-white">
            <div className="absolute inset-0 z-0 opacity-[0.15]" style={{ backgroundImage: 'radial-gradient(circle at center, var(--aether-cyan) 1.5px, transparent 1.5px)', backgroundSize: '50px 50px' }} />
            <CyberCircuitBg />

            <div className="fixed top-6 left-0 w-full z-50 flex justify-center px-4">
                <BottomNavbar isTop={true} />
            </div>

            {/* container หลัก: เปลี่ยนเป็น items-center justify-center และใช้ lg:gap-24 เพื่อจัดกึ่งกลางและระยะห่างที่สวยงาม */}
            <main className="relative z-10 flex-1 flex flex-col lg:flex-row items-center justify-center px-6 lg:px-24 pt-40 pb-24 lg:py-24 gap-12 lg:gap-24">

                {/* Visual Showcase (Left) - ปรับขนาดภาพให้เล็กลงเล็กน้อยเพื่อความสมดุล */}
                <motion.div
                    key={`img-${productId}`}
                    initial={{ opacity: 0, scale: 0.9, x: -20 }}
                    animate={{ opacity: 1, scale: 1, x: 0 }}
                    transition={{ duration: 0.8 }}
                    className="w-full lg:flex-initial flex justify-center lg:justify-end relative group lg:w-auto" // ปรับ flex-initial และ lg:w-auto
                >
                    <div className={`absolute w-[200px] lg:w-[320px] h-[200px] lg:h-[320px] rounded-full blur-[80px] lg:blur-[130px] -z-10 animate-pulse ${currentProduct.color === 'pink' ? 'bg-[var(--aether-pink)]/20' : 'bg-[var(--aether-cyan)]/20'}`} />

                    <div className="w-[240px] md:w-[300px] lg:w-[450px] flex justify-center">
                        <Image
                            src={currentProduct.img}
                            alt={currentProduct.name}
                            width={450}
                            height={450}
                            priority
                            style={{ width: 'auto', height: 'auto' }}
                            className="object-contain drop-shadow-[0_0_40px_rgba(255,255,255,0.1)]"
                        />
                    </div>
                </motion.div>

                {/* Technical Specs (Right) - ขยับเข้าหากึ่งกลาง และจัดความกว้างใหม่ */}
                <motion.div
                    key={`text-${productId}`}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8, delay: 0.1 }}
                    className="w-full lg:w-[380px] shrink-0 lg:flex-initial" // ลดความกว้างกล่องลงอีกนิด และใช้ lg:w-[380px]
                >
                    <header className={`mb-6 border-l-2 pl-5 ${currentProduct.color === 'pink' ? 'border-[var(--aether-pink)]' : 'border-[var(--aether-cyan)]'}`}>
                        <h2 className="text-zinc-500 text-[9px] font-mono tracking-[0.4em] uppercase font-bold opacity-60">
                            Unit_Analysis // {productId}
                        </h2>
                        <h1 className={`text-2xl lg:text-3xl font-black tracking-widest uppercase mt-1 ${currentProduct.color === 'pink' ? 'text-glow-pink text-[var(--aether-pink)]' : 'text-glow-cyan text-[var(--aether-cyan)]'}`}>
                            {currentProduct.name}
                        </h1>
                    </header>

                    {/* Spec List - ปรับ Padding และ Font Size ให้กะทัดรัดยิ่งขึ้น */}
                    <div className="space-y-[1px] bg-white/[0.03] backdrop-blur-md border border-white/5 rounded-sm overflow-hidden">
                        {specs.map((spec, index) => (
                            <div key={index} className="flex justify-between items-center py-2.5 px-4 border-b border-white/5 last:border-0 bg-black/20">
                                <span className="text-[11px] font-mono text-zinc-500 uppercase tracking-widest shrink-0">{`> ${spec.label}`}</span>
                                <span className={`text-xs lg:text-sm tracking-wider font-bold text-right ml-4 ${spec.highlight ? (currentProduct.color === 'pink' ? 'text-[var(--aether-pink)] text-glow-pink' : 'text-[var(--aether-cyan)] text-glow-cyan') : 'text-zinc-300'}`}>
                                    {spec.value}
                                </span>
                            </div>
                        ))}
                    </div>

                    {/* Action Area */}
                    <div className="mt-8">
                        <Link href={`/order?id=${productId}`} className="block w-full">
                            <motion.button
                                whileHover={{ scale: 1.02 }}
                                whileTap={{ scale: 0.98 }}
                                className={`w-full py-4 text-black text-[10px] font-black tracking-[0.5em] uppercase transition-all shadow-xl ${currentProduct.color === 'pink' ? 'bg-[var(--aether-pink)] box-glow-pink' : 'bg-[var(--aether-cyan)] box-glow-cyan'}`}
                            >
                                AUTHORIZE_PURCHASE
                            </motion.button>
                        </Link>

                        <div className="mt-4 flex justify-center">
                            <Link href="/products" className="text-[8px] font-mono text-zinc-600 hover:text-[var(--aether-cyan)] transition-colors tracking-[0.3em] uppercase">
                                {"<< "} Back_to_Showroom
                            </Link>
                        </div>
                    </div>
                </motion.div>
            </main>

            <style jsx global>{`
                .text-glow-cyan { text-shadow: 0 0 10px rgba(0, 229, 255, 0.5); }
                .text-glow-pink { text-shadow: 0 0 10px rgba(255, 0, 153, 0.5); }
                .box-glow-cyan { box-shadow: 0 0 20px rgba(0, 229, 255, 0.3); }
                .box-glow-pink { box-shadow: 0 0 20px rgba(255, 0, 153, 0.3); }
            `}</style>
        </div>
    );
}