"use client";

import { useState } from "react";
import { ParticleBackground } from "@/components/ParticleBackground";
import { TopicInput } from "@/components/TopicInput";
import { LoadingAnimation } from "@/components/LoadingAnimation";
import { ResultCard } from "@/components/ResultCard";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

export default function Home() {
  const [topic, setTopic] = useState("");
  const [explanation, setExplanation] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
  const [activeDepth, setActiveDepth] = useState("Beginner");

  const handleSubmit = async (submittedTopic: string) => {
    setTopic(submittedTopic);
    setExplanation("");
    setError("");
    setIsLoading(true);

    try {
      const response = await fetch("/api/explain", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        // Append depth context
        body: JSON.stringify({ topic: `${submittedTopic} (Depth level: ${activeDepth})` }),
      });

      const data = await response.json();

      if (!response.ok) {
        setError(data.error || "Something went wrong.");
        return;
      }

      setExplanation(data.explanation);
    } catch {
      setError("Something went wrong.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleReset = () => {
    setExplanation("");
    setTopic("");
  };

  return (
    <main className="relative min-h-screen flex flex-col items-center p-6 selection:bg-white/20 overflow-x-hidden">
      <ParticleBackground />

      {/* Header with Branding */}
      <div className="relative z-20 w-full max-w-6xl flex items-center justify-between mb-6">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-purple-400 to-purple-600 flex items-center justify-center">
            <span className="text-white font-extrabold text-xs">C</span>
          </div>
          <span className="font-display font-extrabold text-lg tracking-[-0.02em] text-purple-50">
            ClarifAI
          </span>
        </div>
      </div>

      {/* Main Content Area (Expands to push footer down, centers content when empty) */}
      <div className={cn(
        "relative z-10 w-full max-w-3xl flex-1 flex flex-col transition-all duration-700",
        (!explanation && !isLoading) ? "justify-center items-center" : "justify-start pt-8 pb-40"
      )} style={{ minHeight: !explanation && !isLoading ? "calc(100vh - 200px)" : "auto" }}>

        {/* Entrance State / Hero */}
        {!explanation && !isLoading && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="w-full flex flex-col items-center gap-8"
          >
            {/* Pill Eyebrow */}
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-purple-500/30 bg-purple-500/10 backdrop-blur-sm">
              <span className="relative flex h-1.5 w-1.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-purple-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-purple-300"></span>
              </span>
              <span className="text-[10px] font-sans font-medium tracking-[0.15em] text-purple-200/80 uppercase">
                Gemini 2.5 Flash Active
              </span>
            </div>

            {/* Title */}
            <div className="text-center">
              <h1 className="font-display font-extrabold text-[5rem] md:text-[6.5rem] leading-[0.85] tracking-[-0.05em]">
                <span className="block text-purple-50">AI Study Topic</span>
                <span className="block text-purple-200/30">Explainer</span>
              </h1>
            </div>

            {/* Difficulty Selector Pills */}
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="flex items-center justify-center space-x-2 bg-purple-500/10 p-1 rounded-[100px] border border-purple-500/20"
            >
              {["Beginner", "Intermediate", "Expert"].map((depth) => (
                <button
                  key={depth}
                  onClick={() => setActiveDepth(depth)}
                  className={`px-5 py-2 rounded-[100px] text-sm font-medium transition-all duration-300 ${activeDepth === depth
                      ? "bg-purple-200 text-black"
                      : "text-purple-200/50 hover:text-purple-200/80"
                    }`}
                >
                  {depth}
                </button>
              ))}
            </motion.div>

            {/* Input Field with Animated Glow Effect */}
            <div className="relative w-full max-w-2xl rounded-2xl overflow-visible">
              {/* Animated Moving Glow - Top Side */}
              <div className="absolute -top-2 left-0 right-0 h-4 rounded-2xl opacity-60 animate-glow-flow blur-md" 
                style={{
                  background: "linear-gradient(180deg, rgba(168,85,247,0.5) 0%, rgba(99,102,241,0.5) 50%, transparent 100%)",
                  backgroundSize: "100% 200%",
                }} />
              
              {/* Animated Moving Glow - Bottom Side */}
              <div className="absolute -bottom-2 left-0 right-0 h-4 rounded-2xl opacity-60 animate-glow-flow blur-md" 
                style={{
                  background: "linear-gradient(180deg, transparent 0%, rgba(99,102,241,0.5) 50%, rgba(168,85,247,0.5) 100%)",
                  backgroundSize: "100% 200%",
                }} />
              
              {/* Animated Moving Glow - Left Side */}
              <div className="absolute -left-2 top-0 bottom-0 w-4 rounded-2xl opacity-60 animate-glow-move blur-md" 
                style={{
                  background: "linear-gradient(90deg, rgba(168,85,247,0.5) 0%, rgba(99,102,241,0.5) 50%, transparent 100%)",
                  backgroundSize: "200% 100%",
                }} />
              
              {/* Animated Moving Glow - Right Side */}
              <div className="absolute -right-2 top-0 bottom-0 w-4 rounded-2xl opacity-60 animate-glow-move blur-md" 
                style={{
                  background: "linear-gradient(90deg, transparent 0%, rgba(99,102,241,0.5) 50%, rgba(168,85,247,0.5) 100%)",
                  backgroundSize: "200% 100%",
                }} />
              
              {/* Input Container */}
              <div className="relative rounded-2xl overflow-hidden bg-[#0D0D1A]/20 backdrop-blur-md border border-purple-500/50">
                <TopicInput onSubmit={handleSubmit} isLoading={isLoading} />
              </div>
            </div>

            {/* Try Suggestions Section */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="w-full max-w-2xl text-center"
            >
              <p className="text-xs uppercase tracking-[0.15em] text-purple-200/60 mb-4">Try:</p>
              <div className="flex flex-wrap items-center justify-center gap-2">
                {["Photosynthesis", "Black Holes", "Stoicism", "Calculus"].map((suggestion, idx) => (
                  <motion.button
                    key={suggestion}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.35 + idx * 0.08 }}
                    onClick={() => handleSubmit(suggestion)}
                    className="px-4 py-1.5 rounded-full border border-purple-500/20 bg-transparent text-purple-200/50 text-xs hover:border-purple-400/50 hover:text-purple-200/90 transition-all duration-300"
                  >
                    {suggestion}
                  </motion.button>
                ))}
              </div>
            </motion.div>

            {error && !isLoading && (
              <p className="text-center text-sm text-red-400 font-sans tracking-wide">
                {error}
              </p>
            )}
          </motion.div>
        )}

        {/* Global Loading State */}
        {isLoading && <LoadingAnimation />}

        {/* Result State */}
        {!isLoading && explanation && (
          <ResultCard topic={topic} explanation={explanation} onReset={handleReset} />
        )}
      </div>

      {/* Input Field Area - Fixed to bottom when results appear */}
      {(explanation || isLoading) && (
        <motion.div
          layout
          className="w-full max-w-2xl px-4 z-20 fixed bottom-8 left-1/2 -translate-x-1/2 bg-[#0D0D1A]/80 backdrop-blur-xl border border-purple-500/20 rounded-3xl p-4 shadow-[0_4px_30px_rgba(138,43,226,0.15)]"
        >
          <TopicInput onSubmit={handleSubmit} isLoading={isLoading} />
        </motion.div>
      )}

      {/* Dynamic Animated Glow Effects */}
      <style jsx>{`
        @keyframes glow-move {
          0% {
            background-position: 0% center;
            opacity: 0.8;
            filter: blur(12px);
          }
          50% {
            background-position: 100% center;
            opacity: 1;
            filter: blur(20px);
          }
          100% {
            background-position: 200% center;
            opacity: 0.8;
            filter: blur(12px);
          }
        }
        
        @keyframes glow-flow {
          0% {
            background-position: center 0%;
            opacity: 0.6;
            filter: blur(12px);
          }
          50% {
            background-position: center 100%;
            opacity: 1;
            filter: blur(20px);
          }
          100% {
            background-position: center 200%;
            opacity: 0.6;
            filter: blur(12px);
          }
        }
        
        @keyframes glow-pulse {
          0% {
            background-position: 0% center;
            opacity: 0.4;
          }
          50% {
            background-position: 100% center;
            opacity: 0.8;
          }
          100% {
            background-position: 200% center;
            opacity: 0.4;
          }
        }
        
        @keyframes glow-breathe {
          0% {
            opacity: 0.4;
            transform: scale(0.98);
          }
          50% {
            opacity: 0.8;
            transform: scale(1.02);
          }
          100% {
            opacity: 0.4;
            transform: scale(0.98);
          }
        }
        
        @keyframes shimmer {
          0% {
            background-position: -200% center;
          }
          100% {
            background-position: 200% center;
          }
        }
        
        .animate-glow-move {
          animation: glow-move 3s ease-in-out infinite;
        }
        
        .animate-glow-flow {
          animation: glow-flow 3s ease-in-out infinite;
        }
        
        .animate-glow-pulse {
          animation: glow-pulse 2.5s ease-in-out infinite;
        }
        
        .animate-glow-breathe {
          animation: glow-breathe 3.5s ease-in-out infinite;
        }
      `}</style>
    </main>
  );
}
