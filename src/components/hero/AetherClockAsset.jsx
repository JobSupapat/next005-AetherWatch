"use client";

import { motion } from "framer-motion";
import Image from "next/image";

export default function AetherClockAsset() {
    return (
        <div className="relative w-full h-full flex items-center justify-center">

            {/* --- 1. Ambient Background Glow (แสงเรืองแสงหลังนาฬิกา) --- */}
            <motion.div
                animate={{
                    scale: [1, 1.15, 1],
                    opacity: [0.4, 0.6, 0.4]
                }}
                transition={{
                    duration: 4,
                    repeat: Infinity,
                    ease: "easeInOut"
                }}
                className="absolute w-[280px] h-[280px] bg-[var(--aether-cyan)] rounded-full blur-[90px] -z-10"
            />

            {/* --- 2. Cyber Scanning Ring (วงแหวนหมุนรอบนาฬิกา) --- */}
            <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
                className="absolute w-[360px] h-[360px] border border-[var(--aether-cyan)]/20 rounded-full border-dashed -z-10"
            />

            {/* --- 3. Outer HUD Ring (วงแหวนเส้นบางนอกสุด) --- */}
            <div className="absolute w-[420px] h-[420px] border border-[var(--aether-cyan)]/5 rounded-full -z-10" />

            {/* --- 4. Main Watch Image (พระเอกของเรา) --- */}
            <motion.div
                // Floating Animation: ลอยขึ้น-ลงอย่างนุ่มนวล
                animate={{ y: [0, -15, 0] }}
                transition={{
                    duration: 5,
                    repeat: Infinity,
                    ease: "easeInOut"
                }}
                className="relative z-10 w-[320px] h-[320px] flex items-center justify-center drop-shadow-[0_0_30px_rgba(0,229,255,0.4)]"
            >
                {/* Director: อย่าลืมตั้งชื่อไฟล์ว่า aether-watch.png 
                   แล้วนำไปวางไว้ในโฟลเดอร์ public/ นะครับ
                */}
                <Image
                    src="/aw-product-001_Nobg.png"
                    alt="Aether Watch Premium"
                    width={500} // ขนาดตามที่ Director แจ้ง
                    height={500}
                    priority
                    className="object-contain"
                />
            </motion.div>

            {/* --- 5. Reflection / Light Streak (เอฟเฟกต์แสงพาดผ่านตัวเรือน) --- */}
            <motion.div
                animate={{
                    x: [-300, 300],
                    opacity: [0, 0.5, 0]
                }}
                transition={{
                    duration: 3,
                    repeat: Infinity,
                    repeatDelay: 5,
                    ease: "linear"
                }}
                className="absolute w-[100px] h-[500px] bg-white/10 skew-x-[-25deg] blur-xl z-20 pointer-events-none"
            />

        </div>
    );
}