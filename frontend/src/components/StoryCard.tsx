"use client";

import { motion } from "framer-motion";

interface StoryCardProps {
    title?: string;
    content: string;
    genre?: string;
    date?: string;
    index?: number;
    selected?: boolean;
    onClick?: () => void;
    actions?: React.ReactNode;
}

export default function StoryCard({
    title,
    content,
    genre,
    date,
    index = 0,
    selected = false,
    onClick,
    actions,
}: StoryCardProps) {
    const genreColors: Record<string, string> = {
        Fantasy: "from-purple-500 to-violet-600",
        "Sci-Fi": "from-cyan-500 to-blue-600",
        Mystery: "from-amber-500 to-orange-600",
        Horror: "from-red-500 to-rose-600",
    };

    const genreBg = genre ? genreColors[genre] || "from-primary to-secondary-violet" : "";

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1, duration: 0.4 }}
            onClick={onClick}
            className={`card cursor-pointer group relative overflow-hidden
        ${selected ? "border-secondary-teal/50 glow-border ring-1 ring-secondary-teal/30" : ""}
        ${onClick ? "hover:scale-[1.02]" : ""}
      `}
        >
            {/* Gradient accent line */}
            <div className={`absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r ${genreBg || "from-primary to-secondary-violet"} opacity-60`} />

            <div className="space-y-3">
                {/* Header */}
                <div className="flex items-start justify-between gap-3">
                    <div className="flex-1 min-w-0">
                        {title && (
                            <h3 className="font-poppins font-semibold text-text-primary truncate">
                                {title}
                            </h3>
                        )}
                        <div className="flex items-center gap-2 mt-1">
                            {genre && (
                                <span
                                    className={`inline-flex px-2.5 py-0.5 text-xs font-medium rounded-full bg-gradient-to-r ${genreBg} text-white`}
                                >
                                    {genre}
                                </span>
                            )}
                            {date && (
                                <span className="text-xs text-text-muted">{date}</span>
                            )}
                        </div>
                    </div>
                    {selected && (
                        <motion.div
                            initial={{ scale: 0 }}
                            animate={{ scale: 1 }}
                            className="w-6 h-6 rounded-full bg-secondary-teal flex items-center justify-center flex-shrink-0"
                        >
                            <svg className="w-3 h-3 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                            </svg>
                        </motion.div>
                    )}
                </div>

                {/* Content */}
                <p className="text-text-secondary text-sm leading-relaxed line-clamp-4">
                    {content}
                </p>

                {/* Actions */}
                {actions && (
                    <div className="flex items-center gap-2 pt-2 border-t border-white/5">
                        {actions}
                    </div>
                )}
            </div>
        </motion.div>
    );
}
