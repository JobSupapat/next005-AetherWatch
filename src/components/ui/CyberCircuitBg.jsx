"use client";

import { motion } from "framer-motion";

export default function CyberCircuitBg() {
    const drawAnimation = {
        hidden: { pathLength: 0, opacity: 0 },
        visible: {
            pathLength: 1,
            opacity: 0.6,
            transition: {
                pathLength: {
                    duration: 3,
                    ease: "easeInOut",
                    repeat: Infinity,
                    repeatDelay: 1
                },
                opacity: { duration: 0.5 }
            }
        }
    };

    return (
        <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">

            {/* --- วงจรฝั่งซ้ายบน (Aether Cyan) [UPDATE: ขยับลง 15px] --- */}
            {/* ปรับ top จากเดิม 0 เป็น 15px หรือปรับค่า Y ใน Path แทน (ในที่นี้ปรับ Y ใน Path เพื่อความชัวร์ของ SVG Viewport) */}
            <svg className="absolute top-0 left-0 w-[500px] h-[500px]" overflow="visible">
                {/* เส้น Data หลัก: ทุกจุด Y จะถูกบวกเพิ่ม 15 (เช่น 120 -> 135, 190 -> 205) */}
                <motion.path
                    d="M -20 135 L 150 135 L 220 205 L 220 315 L 250 345 L 350 345"
                    fill="transparent"
                    stroke="var(--aether-cyan)"
                    strokeWidth="1.5"
                    variants={drawAnimation}
                    initial="hidden"
                    animate="visible"
                    className="box-glow-cyan"
                />
                {/* เส้นตกแต่งขนาน: ทุกจุด Y จะถูกบวกเพิ่ม 15 (เช่น 130 -> 145, 195 -> 210) */}
                <motion.path
                    d="M -20 145 L 145 145 L 210 210 L 210 265"
                    fill="transparent"
                    stroke="var(--aether-cyan)"
                    strokeWidth="0.5"
                    strokeDasharray="4 4"
                    variants={drawAnimation}
                    initial="hidden"
                    animate="visible"
                />
                {/* Node ปลายสาย: ค่า cy ถูกปรับจาก 330 เป็น 345 */}
                <motion.circle
                    cx="350" cy="345" r="4"
                    fill="var(--aether-cyan)"
                    animate={{
                        opacity: [0.2, 1, 0.2],
                        scale: [1, 1.2, 1]
                    }}
                    transition={{
                        duration: 2,
                        repeat: Infinity,
                        ease: "easeInOut"
                    }}
                    className="box-glow-cyan"
                />
            </svg>

            {/* --- วงจรฝั่งขวาล่าง (Aether Pink) [คงเดิม] --- */}
            <svg className="absolute bottom-0 right-0 w-[600px] h-[500px]" overflow="visible">
                <motion.path
                    d="M 620 380 L 450 380 L 350 280 L 200 280 L 150 230 L 80 230"
                    fill="transparent"
                    stroke="var(--aether-pink)"
                    strokeWidth="1.5"
                    variants={drawAnimation}
                    initial="hidden"
                    animate="visible"
                    className="box-glow-pink"
                />
                <motion.rect
                    x="75" y="225" width="10" height="10"
                    fill="transparent"
                    stroke="var(--aether-pink)"
                    strokeWidth="1.5"
                    animate={{
                        rotate: [0, 90, 180, 270, 360],
                        opacity: [0.4, 1, 0.4]
                    }}
                    transition={{
                        duration: 4,
                        repeat: Infinity,
                        ease: "linear"
                    }}
                />
            </svg>

            {/* Static HUD Decoration & Particles [คงเดิม] */}
            <div className="absolute top-[40%] left-[5%] w-[1px] h-20 bg-gradient-to-b from-transparent via-[var(--aether-cyan)]/20 to-transparent" />
            <div className="absolute bottom-[30%] right-[5%] w-[1px] h-20 bg-gradient-to-b from-transparent via-[var(--aether-pink)]/20 to-transparent" />
            <div className="absolute top-[38%] left-[22%] w-1.5 h-1.5 bg-white rounded-full animate-ping opacity-70" />
            <div className="absolute bottom-[28%] right-[35%] w-1 h-1 bg-[var(--aether-cyan)] rounded-full animate-pulse opacity-80" />

        </div>
    );
}

