import { Sparkles, Github, Heart } from "lucide-react";
import Link from "next/link";

export default function Footer() {
    return (
        <footer className="border-t border-white/5 bg-dark-bg/80 backdrop-blur-sm">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {/* Brand */}
                    <div className="space-y-4">
                        <div className="flex items-center gap-2">
                            <Sparkles className="w-6 h-6 text-secondary-violet" />
                            <span className="font-poppins font-bold text-lg gradient-text">
                                AI Dungeon
                            </span>
                        </div>
                        <p className="text-text-muted text-sm leading-relaxed max-w-xs">
                            Forge interactive fantasy stories with the power of AI.
                            Explore, create, and unleash your imagination.
                        </p>
                    </div>

                    {/* Navigation */}
                    <div className="space-y-4">
                        <h4 className="font-poppins font-semibold text-text-primary">Navigate</h4>
                        <div className="space-y-2">
                            {[
                                { href: "/", label: "Home" },
                                { href: "/generator", label: "Story Generator" },
                                { href: "/saved", label: "Saved Stories" },
                                { href: "/about", label: "About" },
                            ].map((link) => (
                                <Link
                                    key={link.href}
                                    href={link.href}
                                    className="block text-text-muted text-sm hover:text-secondary-violet transition-colors duration-200"
                                >
                                    {link.label}
                                </Link>
                            ))}
                        </div>
                    </div>

                    {/* Tech */}
                    <div className="space-y-4">
                        <h4 className="font-poppins font-semibold text-text-primary">Tech Stack</h4>
                        <div className="flex flex-wrap gap-2">
                            {["Next.js", "React", "Tailwind", "FastAPI", "GPT-2"].map((tech) => (
                                <span
                                    key={tech}
                                    className="px-3 py-1 text-xs font-medium bg-dark-card border border-white/5 rounded-full text-text-muted"
                                >
                                    {tech}
                                </span>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Bottom Bar */}
                <div className="mt-12 pt-8 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-4">
                    <p className="text-text-muted text-xs">
                        © 2026 AI Dungeon Story Generator. All rights reserved.
                    </p>
                    <p className="text-text-muted text-xs flex items-center gap-1">
                        Made with <Heart className="w-3 h-3 text-red-400 fill-red-400" /> using AI
                    </p>
                </div>
            </div>
        </footer>
    );
}
