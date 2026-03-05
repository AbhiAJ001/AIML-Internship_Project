"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Sparkles, Menu, X } from "lucide-react";

const navLinks = [
    { href: "/", label: "Home" },
    { href: "/generator", label: "Generator" },
    { href: "/saved", label: "Saved Stories" },
    { href: "/about", label: "About" },
];

export default function Navbar() {
    const pathname = usePathname();
    const [mobileOpen, setMobileOpen] = useState(false);

    return (
        <nav className="fixed top-0 left-0 right-0 z-50 glass border-b border-white/5">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between h-16">
                    {/* Logo */}
                    <Link href="/" className="flex items-center gap-2 group">
                        <div className="relative">
                            <Sparkles className="w-7 h-7 text-secondary-violet group-hover:text-secondary-teal transition-colors duration-300" />
                            <div className="absolute inset-0 w-7 h-7 bg-secondary-violet/20 rounded-full blur-lg group-hover:bg-secondary-teal/20 transition-colors duration-300" />
                        </div>
                        <span className="font-poppins font-bold text-lg gradient-text">
                            AI Dungeon
                        </span>
                    </Link>

                    {/* Desktop Nav */}
                    <div className="hidden md:flex items-center gap-1">
                        {navLinks.map((link) => {
                            const isActive = pathname === link.href;
                            return (
                                <Link
                                    key={link.href}
                                    href={link.href}
                                    className={`relative px-4 py-2 font-inter text-sm font-medium rounded-lg transition-all duration-200
                    ${isActive
                                            ? "text-text-primary"
                                            : "text-text-muted hover:text-text-primary"
                                        }`}
                                >
                                    {isActive && (
                                        <motion.div
                                            layoutId="activeNav"
                                            className="absolute inset-0 bg-primary/15 border border-primary/20 rounded-lg"
                                            transition={{ type: "spring", stiffness: 380, damping: 30 }}
                                        />
                                    )}
                                    <span className="relative z-10">{link.label}</span>
                                </Link>
                            );
                        })}
                    </div>

                    {/* CTA Button */}
                    <Link
                        href="/generator"
                        className="hidden md:inline-flex btn-primary text-sm !px-4 !py-2"
                    >
                        <Sparkles className="w-4 h-4 mr-2" />
                        Start Writing
                    </Link>

                    {/* Mobile Menu Button */}
                    <button
                        onClick={() => setMobileOpen(!mobileOpen)}
                        className="md:hidden p-2 text-text-secondary hover:text-text-primary transition-colors"
                    >
                        {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
                    </button>
                </div>
            </div>

            {/* Mobile Menu */}
            <AnimatePresence>
                {mobileOpen && (
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        className="md:hidden glass border-t border-white/5"
                    >
                        <div className="px-4 py-4 space-y-2">
                            {navLinks.map((link) => {
                                const isActive = pathname === link.href;
                                return (
                                    <Link
                                        key={link.href}
                                        href={link.href}
                                        onClick={() => setMobileOpen(false)}
                                        className={`block px-4 py-3 rounded-lg text-sm font-medium transition-all duration-200
                      ${isActive
                                                ? "bg-primary/15 text-text-primary"
                                                : "text-text-muted hover:bg-dark-card hover:text-text-primary"
                                            }`}
                                    >
                                        {link.label}
                                    </Link>
                                );
                            })}
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </nav>
    );
}
