"use client";

import { motion } from "framer-motion";

export function LoadingAnimation() {
    return (
        <div className="w-full py-16 flex flex-col items-center justify-center space-y-12">
            <div className="relative w-20 h-20 flex items-center justify-center">
                {/* Ring 1 - Outer (Fastest, CW) */}
                <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ duration: 1.2, repeat: Infinity, ease: "linear" }}
                    className="absolute inset-0 rounded-full border border-purple-300/40 border-t-transparent"
                />

                {/* Ring 2 - Middle (Medium, CCW) */}
                <motion.div
                    animate={{ rotate: -360 }}
                    transition={{ duration: 1.8, repeat: Infinity, ease: "linear" }}
                    className="absolute inset-2 rounded-full border border-purple-400/60 border-b-transparent"
                />

                {/* Ring 3 - Inner (Slowest, CW) */}
                <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ duration: 2.5, repeat: Infinity, ease: "linear" }}
                    className="absolute inset-4 rounded-full border border-purple-500/80 border-r-transparent"
                />

                {/* Center glowing core */}
                <motion.div
                    animate={{ opacity: [0.3, 1, 0.3], scale: [0.8, 1, 0.8] }}
                    transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                    className="w-2 h-2 rounded-full bg-purple-200 shadow-[0_0_10px_rgba(233,213,255,0.8)]"
                />
            </div>

            <motion.p
                animate={{ opacity: [0.3, 0.8, 0.3] }}
                transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                className="text-purple-200/60 font-sans text-xs tracking-[0.2em] uppercase"
            >
                Synthesizing
            </motion.p>
        </div>
    );
}
