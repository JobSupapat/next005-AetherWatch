"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";

export default function ProductCard({ product }) {
    const isPink = product.color === "pink";
    const themeColor = isPink ? "var(--aether-pink)" : "var(--aether-cyan)";
    const glowClass = isPink ? "box-glow-pink" : "box-glow-cyan";

    return (
        <Link href={`/products/${product.id}`}>
            <motion.div
                whileHover={{ y: -5 }}
                className="relative group p-[1px] h-[450px] cursor-pointer"
            >
                {/* --- Outer Frame --- */}
                <div
                    className={`absolute inset-0 bg-white/5 border border-white/10 group-hover:border-[${themeColor}]/50 transition-colors duration-500`}
                    style={{ clipPath: 'polygon(0 0, 85% 0, 100% 15%, 100% 100%, 15% 100%, 0 85%)' }}
                />

                {/* --- Content Area --- */}
                <div
                    className="relative h-full w-full bg-[#050505]/80 backdrop-blur-sm overflow-hidden flex flex-col p-6"
                    style={{ clipPath: 'polygon(0 0, 85% 0, 100% 15%, 100% 100%, 15% 100%, 0 85%)' }}
                >
                    {/* ID Label */}
                    <span className="text-[10px] font-mono text-zinc-600 tracking-widest mb-4">
                        ID_REF: {product.id}
                    </span>

                    {/* Product Image Area */}
                    <div className="relative flex-1 flex items-center justify-center group-hover:scale-110 transition-transform duration-500">
                        <div className={`absolute w-32 h-32 rounded-full blur-[60px] opacity-20 group-hover:opacity-40 transition-opacity`} style={{ backgroundColor: themeColor }} />
                        <Image
                            src={product.img}
                            alt={product.name}
                            width={300}
                            height={300}
                            style={{ width: 'auto', height: 'auto', maxHeight: '250px' }}
                            priority={Number(product.id) <= 3}
                            className="object-contain drop-shadow-2xl"
                        />
                    </div>

                    {/* Info Area */}
                    <div className="mt-4">
                        <h3 className={`text-lg font-bold tracking-widest uppercase transition-colors duration-300 ${isPink ? 'group-hover:text-[var(--aether-pink)]' : 'group-hover:text-[var(--aether-cyan)]'}`}>
                            {product.name}
                        </h3>
                        <div className="flex justify-between items-end mt-2">
                            <span className="text-zinc-400 font-mono text-sm uppercase tracking-tighter ml-4">THB {product.price}</span>

                            <div className={`w-8 h-8 flex items-center justify-center border border-white/10 group-hover:border-[${themeColor}] transition-all`}>
                                <span className="text-[10px] group-hover:scale-125 transition-transform">👁</span>
                            </div>
                        </div>
                    </div>

                    {/* Bottom Decorative Line */}
                    <div className={`absolute bottom-0 left-0 w-full h-[2px] opacity-0 group-hover:opacity-100 transition-opacity ${glowClass}`} style={{ backgroundColor: themeColor }} />
                </div>
            </motion.div>
        </Link>
    );
}