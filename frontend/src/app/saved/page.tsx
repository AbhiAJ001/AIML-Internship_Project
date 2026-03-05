"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
    BookOpen, Download, Trash2, ArrowRight, Search,
    Loader2, FolderOpen
} from "lucide-react";
import Link from "next/link";
import StoryCard from "@/components/StoryCard";

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000";

interface SavedStory {
    id: string;
    title: string;
    genre: string;
    content: string;
    created_at: string;
}

export default function SavedStoriesPage() {
    const [stories, setStories] = useState<SavedStory[]>([]);
    const [loading, setLoading] = useState(true);
    const [searchQuery, setSearchQuery] = useState("");
    const [expandedStory, setExpandedStory] = useState<string | null>(null);

    useEffect(() => {
        fetchStories();
    }, []);

    const fetchStories = async () => {
        setLoading(true);
        try {
            const res = await fetch(`${API_URL}/api/stories`);
            if (!res.ok) throw new Error("Failed to fetch");
            const data = await res.json();
            setStories(data.stories || []);
        } catch {
            // Fallback to localStorage
            const saved = JSON.parse(localStorage.getItem("ai_dungeon_stories") || "[]");
            setStories(saved);
        } finally {
            setLoading(false);
        }
    };

    const handleDelete = async (id: string) => {
        try {
            await fetch(`${API_URL}/api/stories/${id}`, { method: "DELETE" });
        } catch {
            // Delete from localStorage
            const saved = JSON.parse(localStorage.getItem("ai_dungeon_stories") || "[]");
            const filtered = saved.filter((s: SavedStory) => s.id !== id);
            localStorage.setItem("ai_dungeon_stories", JSON.stringify(filtered));
        }
        setStories((prev) => prev.filter((s) => s.id !== id));
    };

    const handleDownload = (story: SavedStory) => {
        const blob = new Blob(
            [`Title: ${story.title}\nGenre: ${story.genre}\nDate: ${new Date(story.created_at).toLocaleDateString()}\n\n${story.content}`],
            { type: "text/plain" }
        );
        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = `${story.title.replace(/[^a-zA-Z0-9]/g, "_")}.txt`;
        a.click();
        URL.revokeObjectURL(url);
    };

    const filteredStories = stories.filter(
        (s) =>
            s.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
            s.genre.toLowerCase().includes(searchQuery.toLowerCase()) ||
            s.content.toLowerCase().includes(searchQuery.toLowerCase())
    );

    const formatDate = (dateStr: string) => {
        try {
            return new Date(dateStr).toLocaleDateString("en-US", {
                month: "short",
                day: "numeric",
                year: "numeric",
            });
        } catch {
            return dateStr;
        }
    };

    return (
        <div className="min-h-screen py-8 px-4 sm:px-6 lg:px-8">
            <div className="max-w-6xl mx-auto">
                {/* Header */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="mb-8"
                >
                    <h1 className="section-heading flex items-center gap-3">
                        <BookOpen className="w-8 h-8 text-secondary-violet" />
                        Saved <span className="gradient-text">Stories</span>
                    </h1>
                    <p className="text-text-secondary mt-2">
                        Your collection of generated stories. Continue, download, or manage them.
                    </p>
                </motion.div>

                {/* Search Bar */}
                <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1 }}
                    className="mb-8"
                >
                    <div className="relative max-w-md">
                        <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-text-muted" />
                        <input
                            type="text"
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            placeholder="Search stories by title, genre, or content..."
                            className="input-field pl-12"
                        />
                    </div>
                </motion.div>

                {/* Loading */}
                {loading && (
                    <div className="flex items-center justify-center py-20">
                        <Loader2 className="w-8 h-8 text-secondary-violet animate-spin" />
                    </div>
                )}

                {/* Stories Grid */}
                {!loading && filteredStories.length > 0 && (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {filteredStories.map((story, i) => (
                            <motion.div
                                key={story.id}
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: i * 0.05 }}
                                className="card group relative overflow-hidden"
                            >
                                {/* Genre accent */}
                                <div className={`absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r
                  ${story.genre === "Fantasy" ? "from-purple-500 to-violet-600" :
                                        story.genre === "Sci-Fi" ? "from-cyan-500 to-blue-600" :
                                            story.genre === "Mystery" ? "from-amber-500 to-orange-600" :
                                                "from-red-500 to-rose-600"} opacity-60`}
                                />

                                <div className="space-y-3">
                                    <div className="flex items-start justify-between gap-2">
                                        <h3 className="font-poppins font-semibold text-text-primary line-clamp-1 flex-1">
                                            {story.title}
                                        </h3>
                                    </div>

                                    <div className="flex items-center gap-2">
                                        <span className={`px-2.5 py-0.5 text-xs font-medium rounded-full bg-gradient-to-r text-white
                      ${story.genre === "Fantasy" ? "from-purple-500 to-violet-600" :
                                                story.genre === "Sci-Fi" ? "from-cyan-500 to-blue-600" :
                                                    story.genre === "Mystery" ? "from-amber-500 to-orange-600" :
                                                        "from-red-500 to-rose-600"}`}
                                        >
                                            {story.genre}
                                        </span>
                                        <span className="text-xs text-text-muted">
                                            {formatDate(story.created_at)}
                                        </span>
                                    </div>

                                    <p
                                        className={`text-text-secondary text-sm leading-relaxed cursor-pointer
                      ${expandedStory === story.id ? "" : "line-clamp-4"}`}
                                        onClick={() => setExpandedStory(expandedStory === story.id ? null : story.id)}
                                    >
                                        {story.content}
                                    </p>

                                    <div className="flex items-center gap-2 pt-2 border-t border-white/5">
                                        <button
                                            onClick={() => handleDownload(story)}
                                            className="btn-ghost text-xs flex items-center gap-1"
                                        >
                                            <Download className="w-3.5 h-3.5" /> Download
                                        </button>
                                        <button
                                            onClick={() => handleDelete(story.id)}
                                            className="btn-ghost text-xs flex items-center gap-1 text-red-400 hover:text-red-300"
                                        >
                                            <Trash2 className="w-3.5 h-3.5" /> Delete
                                        </button>
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                )}

                {/* Empty State */}
                {!loading && filteredStories.length === 0 && (
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="card !p-16 text-center"
                    >
                        <div className="w-20 h-20 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-6">
                            <FolderOpen className="w-10 h-10 text-secondary-violet" />
                        </div>
                        <h3 className="font-poppins text-xl font-semibold text-text-primary mb-2">
                            {searchQuery ? "No Stories Found" : "No Saved Stories Yet"}
                        </h3>
                        <p className="text-text-secondary max-w-md mx-auto mb-6">
                            {searchQuery
                                ? "Try a different search term."
                                : "Start creating stories in the Generator and save your favorites here."}
                        </p>
                        {!searchQuery && (
                            <Link href="/generator" className="btn-primary inline-flex">
                                Start Writing <ArrowRight className="w-4 h-4 ml-2" />
                            </Link>
                        )}
                    </motion.div>
                )}
            </div>
        </div>
    );
}
