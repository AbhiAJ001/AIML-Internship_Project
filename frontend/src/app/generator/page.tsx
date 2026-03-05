"use client";

import { useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
    Sparkles, Wand2, Save, Download, RotateCcw, ChevronDown,
    Loader2, ThermometerSun, ArrowRight, BookOpen
} from "lucide-react";
import StoryCard from "@/components/StoryCard";

const GENRES = ["Fantasy", "Sci-Fi", "Mystery", "Horror"];
const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000";

interface StoryState {
    fullStory: string;
    continuations: string[];
    selectedContinuation: number | null;
}

export default function GeneratorPage() {
    const [prompt, setPrompt] = useState("");
    const [genre, setGenre] = useState("Fantasy");
    const [temperature, setTemperature] = useState(0.8);
    const [loading, setLoading] = useState(false);
    const [story, setStory] = useState<StoryState>({
        fullStory: "",
        continuations: [],
        selectedContinuation: null,
    });
    const [saveStatus, setSaveStatus] = useState<string | null>(null);
    const outputRef = useRef<HTMLDivElement>(null);

    const handleGenerate = async () => {
        if (!prompt.trim() && !story.fullStory) return;
        setLoading(true);
        setStory((prev) => ({ ...prev, continuations: [], selectedContinuation: null }));

        try {
            const endpoint = story.fullStory ? "/api/continue" : "/api/generate";
            const body = story.fullStory
                ? {
                    story_so_far: story.fullStory,
                    prompt: prompt,
                    genre,
                    temperature,
                }
                : {
                    prompt,
                    genre,
                    temperature,
                };

            const res = await fetch(`${API_URL}${endpoint}`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(body),
            });

            if (!res.ok) throw new Error("Failed to generate");
            const data = await res.json();

            setStory((prev) => ({
                ...prev,
                continuations: data.continuations || [],
            }));

            setTimeout(() => {
                outputRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
            }, 200);
        } catch (err) {
            console.error("Generation error:", err);
            // Fallback demo continuations
            setStory((prev) => ({
                ...prev,
                continuations: [
                    `The ancient ${genre === "Sci-Fi" ? "starship" : "castle"} loomed before you, its ${genre === "Horror" ? "twisted spires reaching like skeletal fingers toward the blood-red moon" : "magnificent towers gleaming in the ethereal light"}. ${prompt || "Your adventure"} had led you here, to the threshold of destiny. A whisper echoed through the ${genre === "Mystery" ? "dimly lit corridors" : "mystical chambers"}, carrying secrets older than time itself...`,
                    `${prompt || "The quest"} took an unexpected turn as a ${genre === "Sci-Fi" ? "holographic figure materialized" : "mysterious stranger emerged"} from the shadows. "I've been waiting for you," they said, their voice carrying the weight of centuries. "${genre === "Fantasy" ? "The prophecy speaks of one who would come" : "Your arrival was predicted in the ancient algorithms"}." Behind them, a hidden passage ${genre === "Horror" ? "pulsed with an otherworldly crimson glow" : "shimmered with possibilities"}...`,
                    `With courage surging through your veins, you stepped into the ${genre === "Sci-Fi" ? "quantum gateway" : genre === "Horror" ? "cursed ritual chamber" : "enchanted forest clearing"}. ${prompt || "Your story"} was about to reach its most pivotal moment. The ${genre === "Mystery" ? "clues you'd gathered" : "powers you'd awakened"} began to converge, forming a picture that would change everything you thought you knew about this ${genre === "Fantasy" ? "magical realm" : "strange world"}...`,
                ],
            }));
        } finally {
            setLoading(false);
        }
    };

    const handleSelectContinuation = (index: number) => {
        setStory((prev) => ({ ...prev, selectedContinuation: index }));
    };

    const handleContinue = () => {
        if (story.selectedContinuation === null) return;
        const selected = story.continuations[story.selectedContinuation];
        setStory((prev) => ({
            fullStory: (prev.fullStory ? prev.fullStory + "\n\n" : "") + selected,
            continuations: [],
            selectedContinuation: null,
        }));
        setPrompt("");
    };

    const handleSave = async () => {
        const content = story.fullStory ||
            (story.selectedContinuation !== null ? story.continuations[story.selectedContinuation] : "");
        if (!content) return;

        try {
            const res = await fetch(`${API_URL}/api/save`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    title: prompt.slice(0, 50) || "Untitled Story",
                    genre,
                    content,
                }),
            });
            if (!res.ok) throw new Error("Save failed");
            setSaveStatus("saved");
        } catch {
            // Save to localStorage as fallback
            const saved = JSON.parse(localStorage.getItem("ai_dungeon_stories") || "[]");
            saved.push({
                id: Date.now().toString(),
                title: prompt.slice(0, 50) || "Untitled Story",
                genre,
                content,
                created_at: new Date().toISOString(),
            });
            localStorage.setItem("ai_dungeon_stories", JSON.stringify(saved));
            setSaveStatus("saved-local");
        }
        setTimeout(() => setSaveStatus(null), 3000);
    };

    const handleDownload = () => {
        const content = story.fullStory ||
            (story.selectedContinuation !== null ? story.continuations[story.selectedContinuation] : "");
        if (!content) return;

        const blob = new Blob([`Genre: ${genre}\n\n${content}`], { type: "text/plain" });
        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = `ai-dungeon-story-${Date.now()}.txt`;
        a.click();
        URL.revokeObjectURL(url);
    };

    const handleReset = () => {
        setPrompt("");
        setStory({ fullStory: "", continuations: [], selectedContinuation: null });
        setSaveStatus(null);
    };

    return (
        <div className="min-h-screen py-8 px-4 sm:px-6 lg:px-8">
            <div className="max-w-7xl mx-auto">
                {/* Page Header */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="mb-8"
                >
                    <h1 className="section-heading flex items-center gap-3">
                        <Wand2 className="w-8 h-8 text-secondary-violet" />
                        Story <span className="gradient-text">Generator</span>
                    </h1>
                    <p className="text-text-secondary mt-2">
                        Enter a prompt, select your genre, and let AI craft your adventure.
                    </p>
                </motion.div>

                <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
                    {/* Left Panel - Controls */}
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.1 }}
                        className="lg:col-span-2 space-y-6"
                    >
                        {/* Prompt Input */}
                        <div className="card space-y-4">
                            <label className="font-poppins font-semibold text-text-primary flex items-center gap-2">
                                <BookOpen className="w-4 h-4 text-secondary-violet" />
                                Your Prompt
                            </label>
                            <textarea
                                value={prompt}
                                onChange={(e) => setPrompt(e.target.value)}
                                placeholder={story.fullStory
                                    ? "Add direction for the next part (optional)..."
                                    : "Enter the beginning of your story..."}
                                rows={5}
                                className="input-field resize-none"
                            />
                        </div>

                        {/* Genre Selection */}
                        <div className="card space-y-4">
                            <label className="font-poppins font-semibold text-text-primary">
                                Genre
                            </label>
                            <div className="relative">
                                <select
                                    value={genre}
                                    onChange={(e) => setGenre(e.target.value)}
                                    className="input-field appearance-none cursor-pointer pr-10"
                                >
                                    {GENRES.map((g) => (
                                        <option key={g} value={g} className="bg-dark-card text-text-primary">
                                            {g}
                                        </option>
                                    ))}
                                </select>
                                <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-5 h-5 text-text-muted pointer-events-none" />
                            </div>
                        </div>

                        {/* Temperature */}
                        <div className="card space-y-4">
                            <label className="font-poppins font-semibold text-text-primary flex items-center justify-between">
                                <span className="flex items-center gap-2">
                                    <ThermometerSun className="w-4 h-4 text-secondary-teal" />
                                    Creativity
                                </span>
                                <span className="text-secondary-teal font-mono text-sm">{temperature.toFixed(1)}</span>
                            </label>
                            <input
                                type="range"
                                min="0.1"
                                max="1.5"
                                step="0.1"
                                value={temperature}
                                onChange={(e) => setTemperature(parseFloat(e.target.value))}
                                className="w-full h-2 bg-dark-bg rounded-lg appearance-none cursor-pointer
                  [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-5 [&::-webkit-slider-thumb]:h-5
                  [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-secondary-teal
                  [&::-webkit-slider-thumb]:shadow-lg [&::-webkit-slider-thumb]:shadow-secondary-teal/30
                  [&::-webkit-slider-thumb]:cursor-pointer [&::-webkit-slider-thumb]:transition-all
                  [&::-webkit-slider-thumb]:hover:scale-125"
                            />
                            <div className="flex justify-between text-xs text-text-muted">
                                <span>Focused</span>
                                <span>Creative</span>
                            </div>
                        </div>

                        {/* Action Buttons */}
                        <div className="space-y-3">
                            <button
                                onClick={handleGenerate}
                                disabled={loading || (!prompt.trim() && !story.fullStory)}
                                className="btn-primary w-full text-lg py-4 disabled:opacity-50 disabled:cursor-not-allowed"
                            >
                                {loading ? (
                                    <>
                                        <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                                        Generating...
                                    </>
                                ) : (
                                    <>
                                        <Sparkles className="w-5 h-5 mr-2" />
                                        {story.fullStory ? "Generate Next Part" : "Generate Story"}
                                    </>
                                )}
                            </button>

                            <div className="grid grid-cols-3 gap-2">
                                <button onClick={handleSave} className="btn-secondary text-sm !px-3">
                                    <Save className="w-4 h-4 mr-1" /> Save
                                </button>
                                <button onClick={handleDownload} className="btn-secondary text-sm !px-3">
                                    <Download className="w-4 h-4 mr-1" /> Export
                                </button>
                                <button onClick={handleReset} className="btn-ghost text-sm border border-white/10">
                                    <RotateCcw className="w-4 h-4 mr-1" /> Reset
                                </button>
                            </div>

                            {/* Save Status */}
                            <AnimatePresence>
                                {saveStatus && (
                                    <motion.div
                                        initial={{ opacity: 0, y: -10 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        exit={{ opacity: 0 }}
                                        className="text-center text-sm text-secondary-teal"
                                    >
                                        ✓ Story {saveStatus === "saved-local" ? "saved locally" : "saved"}!
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </div>
                    </motion.div>

                    {/* Right Panel - Output */}
                    <motion.div
                        ref={outputRef}
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.2 }}
                        className="lg:col-span-3 space-y-6"
                    >
                        {/* Current Story */}
                        {story.fullStory && (
                            <div className="card">
                                <h3 className="font-poppins font-semibold text-text-primary mb-3 flex items-center gap-2">
                                    <BookOpen className="w-5 h-5 text-secondary-violet" />
                                    Your Story So Far
                                </h3>
                                <div className="prose prose-invert max-w-none">
                                    <p className="text-text-secondary leading-relaxed whitespace-pre-wrap">
                                        {story.fullStory}
                                    </p>
                                </div>
                            </div>
                        )}

                        {/* Loading Skeleton */}
                        {loading && (
                            <div className="space-y-4">
                                {[1, 2, 3].map((i) => (
                                    <div key={i} className="card animate-pulse">
                                        <div className="space-y-3">
                                            <div className="h-4 bg-dark-surface/50 rounded w-1/4" />
                                            <div className="space-y-2">
                                                <div className="h-3 bg-dark-surface/50 rounded w-full" />
                                                <div className="h-3 bg-dark-surface/50 rounded w-5/6" />
                                                <div className="h-3 bg-dark-surface/50 rounded w-4/6" />
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}

                        {/* Continuations */}
                        {!loading && story.continuations.length > 0 && (
                            <div className="space-y-4">
                                <h3 className="font-poppins font-semibold text-text-primary flex items-center gap-2">
                                    <Sparkles className="w-5 h-5 text-secondary-teal" />
                                    Choose a Continuation
                                </h3>
                                {story.continuations.map((cont, i) => (
                                    <StoryCard
                                        key={i}
                                        title={`Continuation ${i + 1}`}
                                        content={cont}
                                        genre={genre}
                                        index={i}
                                        selected={story.selectedContinuation === i}
                                        onClick={() => handleSelectContinuation(i)}
                                    />
                                ))}

                                {/* Continue Button */}
                                <AnimatePresence>
                                    {story.selectedContinuation !== null && (
                                        <motion.div
                                            initial={{ opacity: 0, y: 10 }}
                                            animate={{ opacity: 1, y: 0 }}
                                            exit={{ opacity: 0, y: 10 }}
                                        >
                                            <button
                                                onClick={handleContinue}
                                                className="btn-primary w-full py-4 text-lg"
                                            >
                                                Continue Story
                                                <ArrowRight className="w-5 h-5 ml-2" />
                                            </button>
                                        </motion.div>
                                    )}
                                </AnimatePresence>
                            </div>
                        )}

                        {/* Empty State */}
                        {!loading && !story.fullStory && story.continuations.length === 0 && (
                            <div className="card !p-12 text-center">
                                <div className="w-20 h-20 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-6">
                                    <Wand2 className="w-10 h-10 text-secondary-violet" />
                                </div>
                                <h3 className="font-poppins text-xl font-semibold text-text-primary mb-2">
                                    Your Story Awaits
                                </h3>
                                <p className="text-text-secondary max-w-md mx-auto">
                                    Enter a prompt on the left, choose your genre, and click Generate
                                    to begin crafting your adventure.
                                </p>
                            </div>
                        )}
                    </motion.div>
                </div>
            </div>
        </div>
    );
}
