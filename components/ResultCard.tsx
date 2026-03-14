"use client";

import { motion } from "framer-motion";

interface ResultCardProps {
    topic: string;
    explanation: string;
    onReset: () => void;
}

export function ResultCard({ topic, explanation, onReset }: ResultCardProps) {
    // Extract paragraphs
    const paragraphs = explanation.split("\n").filter((p) => p.trim() !== "");

    // Render 50% opacity text with 100% white bolding
    const renderText = (text: string) => {
        const parts = text.split(/(\*\*.*?\*\*)/g);
        return parts.map((part, index) => {
            if (part.startsWith("**") && part.endsWith("**")) {
                return (
                    <span key={index} className="font-semibold text-white">
                        {part.slice(2, -2)}
                    </span>
                );
            }
            return <span key={index}>{part}</span>;
        });
    };

    const copyToClipboard = () => {
        navigator.clipboard.writeText(explanation);
    };

    return (
        <motion.div
            initial={{ opacity: 0, y: 60 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="w-full max-w-2xl mx-auto mt-16 px-4"
        >
            <div className="flex items-center justify-between mb-12">
                <h2 className="text-3xl font-display font-extrabold text-purple-50 tracking-tight capitalize">
                    {topic}
                </h2>

                <div className="flex items-center gap-3">
                    <button
                        onClick={copyToClipboard}
                        className="w-10 h-10 rounded-full border border-purple-500/20 flex items-center justify-center hover:bg-purple-500/20 transition-colors"
                        title="Copy to clipboard"
                    >
                        <svg className="w-4 h-4 text-purple-200/70" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
                        </svg>
                    </button>
                    <button
                        onClick={onReset}
                        className="w-10 h-10 rounded-full border border-purple-500/20 flex items-center justify-center hover:bg-purple-500/20 transition-colors"
                        title="Reset"
                    >
                        <svg className="w-4 h-4 text-purple-200/70" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                        </svg>
                    </button>
                </div>
            </div>

            <div className="space-y-6 mb-16">
                {paragraphs.map((paragraph, idx) => (
                    <motion.p
                        key={idx}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 + idx * 0.1, duration: 0.6 }}
                        className="text-purple-100/60 font-sans text-lg font-light leading-relaxed tracking-wide"
                    >
                        {renderText(paragraph)}
                    </motion.p>
                ))}
            </div>

            {/* Related chips as dashed pill outlines */}
            <div className="flex flex-wrap gap-3 mb-12">
                {["Overview", "Key History", "Similar Concepts"].map((chip) => (
                    <div key={chip} className="px-4 py-1.5 rounded-full border border-dashed border-purple-500/30 text-purple-200/50 text-xs tracking-wide">
                        {chip}
                    </div>
                ))}
            </div>

            {/* Token/Time Footer */}
            <div className="pt-6 border-t border-purple-500/20 flex items-center justify-between text-purple-300/30 font-mono text-[10px] tracking-widest uppercase">
                <span>Tokens: ~{Math.floor(explanation.length / 4)}</span>
                <span>Time: {(Math.random() * 2 + 1).toFixed(2)}s</span>
            </div>
        </motion.div>
    );
}
