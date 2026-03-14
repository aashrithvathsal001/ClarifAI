"use client";

import { motion } from "framer-motion";
import { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface HeroCardProps {
    children: ReactNode;
    className?: string;
}

export function HeroCard({ children, className }: HeroCardProps) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
                duration: 0.8,
                ease: [0.16, 1, 0.3, 1], // Custom spring-like easing
            }}
            className={cn(
                "relative w-full max-w-2xl mx-auto p-8 md:p-12 overflow-hidden",
                "rounded-[2.5rem] bg-white/[0.03] backdrop-blur-2xl border border-white/10",
                "shadow-[0_8px_32px_0_rgba(0,0,0,0.3)]",
                className
            )}
        >
            {/* Inner subtle glow to emphasize glass edges */}
            <div className="absolute inset-0 rounded-[2.5rem] ring-1 ring-inset ring-white/5 pointer-events-none" />

            {/* Header section (Title/Subtitle) */}
            <div className="text-center mb-10 space-y-4">
                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.2, duration: 0.5 }}
                    className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/5 border border-white/10 text-cyan-300 text-sm font-medium tracking-wide"
                >
                    <span className="relative flex h-2 w-2">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75"></span>
                        <span className="relative inline-flex rounded-full h-2 w-2 bg-cyan-500"></span>
                    </span>
                    Powered by Generative AI
                </motion.div>

                <motion.h1
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3, duration: 0.6 }}
                    className="text-4xl md:text-5xl font-extrabold tracking-tight text-white/90"
                >
                    AI Study Topic{" "}
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-blue-400 to-cyan-400 animate-gradient-x">
                        Explainer
                    </span>
                </motion.h1>

                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.4, duration: 0.6 }}
                    className="text-lg text-white/50 max-w-md mx-auto"
                >
                    Enter any topic and get a simple AI powered explanation.
                </motion.p>
            </div>

            {/* Main Content Area */}
            <div className="relative z-10">{children}</div>
        </motion.div>
    );
}
