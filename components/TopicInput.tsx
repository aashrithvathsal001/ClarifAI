"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";

interface TopicInputProps {
    onSubmit: (topic: string) => void;
    isLoading: boolean;
}

export function TopicInput({ onSubmit, isLoading }: TopicInputProps) {
    const [topic, setTopic] = useState("");
    const [isFocused, setIsFocused] = useState(false);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!topic.trim()) return;
        onSubmit(topic.trim());
    };

    return (
        <div className="w-full max-w-xl mx-auto space-y-6">
            <form onSubmit={handleSubmit} className="relative group px-6 py-5">
                <input
                    type="text"
                    value={topic}
                    onChange={(e) => setTopic(e.target.value)}
                    onFocus={() => setIsFocused(true)}
                    onBlur={() => setIsFocused(false)}
                    placeholder="Enter a study topic..."
                    disabled={isLoading}
                    className={cn(
                        "w-full bg-transparent border-0 outline-none text-left text-lg md:text-xl pb-0 font-sans font-medium tracking-wide transition-colors duration-500 -ml-6",
                        "text-purple-100 placeholder:text-purple-200/40",
                        isFocused ? "text-purple-50" : "text-purple-200/80",
                        "disabled:opacity-50 caret-purple-400"
                    )}
                />

                {/* Inline Pill Submit Button */}
                <button
                    type="submit"
                    disabled={isLoading || !topic.trim()}
                    className={cn(
                        "absolute right-6 top-1/2 -translate-y-1/2 px-6 py-2 rounded-full font-medium text-sm transition-all duration-300",
                        "bg-purple-500/30 hover:bg-purple-500/40 text-purple-100 disabled:bg-purple-500/10 disabled:text-purple-200/30"
                    )}
                >
                    Explore
                </button>
            </form>
        </div>
    );
}
