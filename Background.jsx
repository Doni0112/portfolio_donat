import React from "react";
import { motion } from "framer-motion";

export default function Background() {
    return (
        <div className="fixed inset-0 -z-10 overflow-hidden bg-[#0a0f1f]">
            {/* Main Gradient Base */}
            <motion.div
                className="absolute inset-0 bg-[radial-gradient(circle_at_40%_40%,rgba(56,189,248,0.35),transparent_70%)]"
                animate={{ rotate: 360 }}
                transition={{ duration: 60, repeat: Infinity, ease: "linear" }}
            />
            <motion.div
                className="absolute inset-0 bg-[radial-gradient(circle_at_80%_70%,rgba(147,51,234,0.25),transparent_70%)]"
                animate={{ rotate: -360 }}
                transition={{ duration: 90, repeat: Infinity, ease: "linear" }}
            />

            {/* Moving Light Beams */}
            <motion.div
                className="absolute w-[200%] h-[200%] bg-[linear-gradient(115deg,rgba(56,189,248,0.1)_0%,rgba(0,0,0,0)_100%)] mix-blend-screen"
                animate={{ x: ["-30%", "30%", "-30%"] }}
                transition={{ duration: 25, repeat: Infinity, ease: "easeInOut" }}
            />

            {/* Floating Particles */}
            {[...Array(25)].map((_, i) => (
                <motion.div
                    key={i}
                    className="absolute w-1 h-1 bg-blue-400/60 rounded-full shadow-[0_0_6px_rgba(56,189,248,0.8)]"
                    style={{
                        top: `${Math.random() * 100}%`,
                        left: `${Math.random() * 100}%`,
                    }}
                    animate={{
                        y: ["0%", "-200%"],
                        opacity: [0, 1, 0],
                        scale: [1, 1.5, 1],
                    }}
                    transition={{
                        duration: 12 + Math.random() * 8,
                        repeat: Infinity,
                        delay: Math.random() * 5,
                    }}
                />
            ))}
        </div>
    );
}
