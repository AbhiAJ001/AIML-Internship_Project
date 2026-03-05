"use client";

import { motion } from "framer-motion";
import {
    Brain, Code2, Cpu, Database, Globe, Layers, Sparkles,
    Zap, ArrowRight, ExternalLink
} from "lucide-react";
import Link from "next/link";

const techStack = [
    {
        name: "Next.js 14",
        desc: "React meta-framework with App Router for routing and SSR",
        icon: Globe,
        color: "from-gray-600 to-gray-800",
    },
    {
        name: "React 18",
        desc: "Component-based UI library with hooks and state management",
        icon: Code2,
        color: "from-cyan-500 to-blue-600",
    },
    {
        name: "Tailwind CSS",
        desc: "Utility-first CSS framework for rapid, responsive styling",
        icon: Layers,
        color: "from-teal-500 to-cyan-600",
    },
    {
        name: "FastAPI",
        desc: "High-performance Python backend with async support",
        icon: Zap,
        color: "from-green-500 to-emerald-600",
    },
    {
        name: "GPT-2 / GPT-Neo",
        desc: "Transformer-based language models for text generation",
        icon: Brain,
        color: "from-purple-500 to-violet-600",
    },
    {
        name: "Hugging Face",
        desc: "Model hosting and inference API for NLP models",
        icon: Cpu,
        color: "from-amber-500 to-orange-600",
    },
];

export default function AboutPage() {
    return (
        <div className="min-h-screen py-8 px-4 sm:px-6 lg:px-8">
            <div className="max-w-5xl mx-auto">
                {/* Header */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="mb-16 text-center"
                >
                    <h1 className="section-heading">
                        About <span className="gradient-text">AI Dungeon</span>
                    </h1>
                    <p className="text-text-secondary mt-4 max-w-2xl mx-auto text-lg">
                        An interactive storytelling platform powered by transformer-based
                        language models, designed for writers, gamers, and AI enthusiasts.
                    </p>
                </motion.div>

                {/* Project Overview */}
                <motion.section
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="mb-16"
                >
                    <div className="card !p-8 relative overflow-hidden">
                        <div className="absolute inset-0 hero-gradient opacity-10" />
                        <div className="relative z-10 space-y-6">
                            <div className="flex items-center gap-3">
                                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary to-secondary-violet flex items-center justify-center">
                                    <Sparkles className="w-6 h-6 text-white" />
                                </div>
                                <div>
                                    <h2 className="font-poppins text-2xl font-bold text-text-primary">
                                        AI Dungeon Story Generator
                                    </h2>
                                    <p className="text-text-muted text-sm">Interactive AI Storytelling Platform</p>
                                </div>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div className="space-y-3">
                                    <h3 className="font-poppins font-semibold text-text-primary">What It Does</h3>
                                    <p className="text-text-secondary text-sm leading-relaxed">
                                        AI Dungeon Story Generator lets you create interactive fantasy stories using
                                        generative AI. Enter a starting prompt, choose from multiple genres (Fantasy,
                                        Sci-Fi, Mystery, Horror), and receive multiple story continuations generated
                                        by GPT language models. Pick your favorite path and keep building your story.
                                    </p>
                                </div>
                                <div className="space-y-3">
                                    <h3 className="font-poppins font-semibold text-text-primary">Why We Built It</h3>
                                    <p className="text-text-secondary text-sm leading-relaxed">
                                        This project demonstrates practical applications of transformer-based language
                                        models in creative writing. It showcases NLP model integration, prompt
                                        engineering, and how AI can augment human creativity rather than replace it.
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                </motion.section>

                {/* How the AI Works */}
                <motion.section
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="mb-16"
                >
                    <h2 className="font-poppins text-2xl font-bold text-text-primary mb-8 text-center">
                        How the <span className="gradient-text">AI Works</span>
                    </h2>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        {[
                            {
                                step: "1",
                                title: "Prompt Engineering",
                                desc: "Your input is combined with genre-specific context to create an optimized prompt that guides the model toward thematically appropriate output.",
                                icon: "📝",
                            },
                            {
                                step: "2",
                                title: "Transformer Generation",
                                desc: "The prompt is processed by a GPT-2 or GPT-Neo model using attention mechanisms. Temperature and sampling parameters control creativity vs. coherence.",
                                icon: "⚡",
                            },
                            {
                                step: "3",
                                title: "Multiple Outputs",
                                desc: "Three distinct continuations are generated with different random seeds, giving you branching narrative paths to choose from.",
                                icon: "🔀",
                            },
                        ].map((item, i) => (
                            <motion.div
                                key={item.step}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: i * 0.1 }}
                                className="card text-center"
                            >
                                <div className="text-4xl mb-4">{item.icon}</div>
                                <div className="text-xs text-secondary-teal font-mono mb-2">STEP {item.step}</div>
                                <h3 className="font-poppins font-semibold text-text-primary mb-2">{item.title}</h3>
                                <p className="text-text-secondary text-sm leading-relaxed">{item.desc}</p>
                            </motion.div>
                        ))}
                    </div>
                </motion.section>

                {/* Model Details */}
                <motion.section
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="mb-16"
                >
                    <div className="card !p-8">
                        <h2 className="font-poppins text-2xl font-bold text-text-primary mb-6 flex items-center gap-3">
                            <Brain className="w-7 h-7 text-secondary-violet" />
                            The Models
                        </h2>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                            <div className="space-y-4">
                                <div className="flex items-center gap-2">
                                    <div className="w-3 h-3 rounded-full bg-gradient-to-r from-purple-500 to-violet-600" />
                                    <h3 className="font-poppins font-semibold text-text-primary">GPT-2</h3>
                                </div>
                                <p className="text-text-secondary text-sm leading-relaxed">
                                    OpenAI&apos;s GPT-2 is a transformer-based language model with 124M to 1.5B
                                    parameters. It excels at generating coherent, contextually relevant text
                                    and serves as our primary generation engine.
                                </p>
                                <div className="flex flex-wrap gap-2">
                                    {["124M–1.5B params", "Transformer", "Autoregressive", "OpenAI"].map((tag) => (
                                        <span key={tag} className="px-2 py-1 text-xs bg-dark-bg border border-white/5 rounded text-text-muted">
                                            {tag}
                                        </span>
                                    ))}
                                </div>
                            </div>
                            <div className="space-y-4">
                                <div className="flex items-center gap-2">
                                    <div className="w-3 h-3 rounded-full bg-gradient-to-r from-cyan-500 to-blue-600" />
                                    <h3 className="font-poppins font-semibold text-text-primary">GPT-Neo</h3>
                                </div>
                                <p className="text-text-secondary text-sm leading-relaxed">
                                    EleutherAI&apos;s GPT-Neo is an open-source alternative to GPT-3,
                                    available in 1.3B and 2.7B parameter versions. It offers
                                    enhanced creative writing capabilities with longer context windows.
                                </p>
                                <div className="flex flex-wrap gap-2">
                                    {["1.3B–2.7B params", "Open Source", "EleutherAI", "Long Context"].map((tag) => (
                                        <span key={tag} className="px-2 py-1 text-xs bg-dark-bg border border-white/5 rounded text-text-muted">
                                            {tag}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>
                </motion.section>

                {/* Tech Stack */}
                <motion.section
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="mb-16"
                >
                    <h2 className="font-poppins text-2xl font-bold text-text-primary mb-8 text-center">
                        Tech <span className="gradient-text">Stack</span>
                    </h2>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                        {techStack.map((tech, i) => (
                            <motion.div
                                key={tech.name}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: i * 0.05 }}
                                className="card group hover:scale-[1.03] transition-transform duration-300"
                            >
                                <div className="flex items-start gap-4">
                                    <div className={`w-10 h-10 rounded-lg bg-gradient-to-br ${tech.color} flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform`}>
                                        <tech.icon className="w-5 h-5 text-white" />
                                    </div>
                                    <div>
                                        <h3 className="font-poppins font-semibold text-text-primary text-sm">
                                            {tech.name}
                                        </h3>
                                        <p className="text-text-muted text-xs mt-1 leading-relaxed">{tech.desc}</p>
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </motion.section>

                {/* Key Parameters */}
                <motion.section
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="mb-16"
                >
                    <div className="card !p-8">
                        <h2 className="font-poppins text-2xl font-bold text-text-primary mb-6">
                            Generation <span className="gradient-text">Parameters</span>
                        </h2>
                        <div className="overflow-x-auto">
                            <table className="w-full text-sm">
                                <thead>
                                    <tr className="border-b border-white/10">
                                        <th className="text-left py-3 px-4 font-poppins font-semibold text-text-primary">Parameter</th>
                                        <th className="text-left py-3 px-4 font-poppins font-semibold text-text-primary">Range</th>
                                        <th className="text-left py-3 px-4 font-poppins font-semibold text-text-primary">Description</th>
                                    </tr>
                                </thead>
                                <tbody className="text-text-secondary">
                                    <tr className="border-b border-white/5">
                                        <td className="py-3 px-4 font-mono text-secondary-teal">temperature</td>
                                        <td className="py-3 px-4">0.1 – 1.5</td>
                                        <td className="py-3 px-4">Controls randomness. Lower = more focused, higher = more creative</td>
                                    </tr>
                                    <tr className="border-b border-white/5">
                                        <td className="py-3 px-4 font-mono text-secondary-teal">top_k</td>
                                        <td className="py-3 px-4">10 – 100</td>
                                        <td className="py-3 px-4">Limits token choices to top K most probable tokens</td>
                                    </tr>
                                    <tr className="border-b border-white/5">
                                        <td className="py-3 px-4 font-mono text-secondary-teal">top_p</td>
                                        <td className="py-3 px-4">0.1 – 1.0</td>
                                        <td className="py-3 px-4">Nucleus sampling: keeps tokens with cumulative probability ≤ p</td>
                                    </tr>
                                    <tr>
                                        <td className="py-3 px-4 font-mono text-secondary-teal">max_length</td>
                                        <td className="py-3 px-4">100 – 500</td>
                                        <td className="py-3 px-4">Maximum number of tokens to generate per continuation</td>
                                    </tr>
                                </tbody>
                            </table>
                        </div>
                    </div>
                </motion.section>

                {/* CTA */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    className="text-center mb-8"
                >
                    <Link href="/generator" className="btn-primary text-lg px-8 py-4 inline-flex">
                        <Sparkles className="w-5 h-5 mr-2" />
                        Try It Now
                        <ArrowRight className="w-5 h-5 ml-2" />
                    </Link>
                </motion.div>
            </div>
        </div>
    );
}
