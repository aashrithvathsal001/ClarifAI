"use client";

interface ExplanationCardProps {
    topic: string;
    explanation: string;
    isLoading: boolean;
    error: string;
}

export default function ExplanationCard({
    topic,
    explanation,
    isLoading,
    error,
}: ExplanationCardProps) {
    if (!isLoading && !explanation && !error) return null;

    return (
        <div className="w-full animate-fade-in-up">
            {/* Loading State */}
            {isLoading && (
                <div className="rounded-2xl border border-white/10 bg-white/5 backdrop-blur-sm p-8">
                    <div className="flex items-center gap-3 mb-6">
                        <div className="w-2 h-2 rounded-full bg-indigo-400 animate-pulse" />
                        <p className="text-white/60 text-sm font-medium">
                            Generating explanation...
                        </p>
                    </div>
                    <div className="space-y-3">
                        <div className="h-4 bg-white/10 rounded-lg animate-pulse w-3/4" />
                        <div className="h-4 bg-white/10 rounded-lg animate-pulse w-full" />
                        <div className="h-4 bg-white/10 rounded-lg animate-pulse w-5/6" />
                        <div className="h-4 bg-white/10 rounded-lg animate-pulse w-2/3" />
                    </div>
                </div>
            )}

            {/* Error State */}
            {!isLoading && error && (
                <div className="rounded-2xl border border-rose-500/20 bg-rose-500/5 backdrop-blur-sm p-6">
                    <div className="flex items-start gap-3">
                        <svg
                            className="w-5 h-5 text-rose-400 mt-0.5 shrink-0"
                            fill="currentColor"
                            viewBox="0 0 20 20"
                        >
                            <path
                                fillRule="evenodd"
                                d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z"
                                clipRule="evenodd"
                            />
                        </svg>
                        <p className="text-rose-300 text-sm">{error}</p>
                    </div>
                </div>
            )}

            {/* Explanation Result */}
            {!isLoading && explanation && (
                <div className="rounded-2xl border border-white/10 bg-white/5 backdrop-blur-sm overflow-hidden">
                    {/* Topic Header */}
                    <div className="px-6 py-4 border-b border-white/10 bg-gradient-to-r from-indigo-600/10 to-violet-600/10">
                        <div className="flex items-center gap-2">
                            <svg
                                className="w-5 h-5 text-indigo-400"
                                fill="none"
                                stroke="currentColor"
                                viewBox="0 0 24 24"
                            >
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth={2}
                                    d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z"
                                />
                            </svg>
                            <h3 className="text-white font-semibold text-lg">
                                {topic}
                            </h3>
                        </div>
                    </div>

                    {/* Explanation Body */}
                    <div className="px-6 py-5">
                        <div className="text-white/80 leading-relaxed whitespace-pre-wrap text-[15px]">
                            {explanation}
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
