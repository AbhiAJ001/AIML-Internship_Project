"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Sparkles, BookOpen, Wand2, Download, ChevronRight, Zap, Palette, Shield } from "lucide-react";

const features = [
  {
    icon: Wand2,
    title: "AI-Powered Stories",
    description: "Harness the power of GPT language models to generate rich, contextual story continuations.",
    gradient: "from-purple-500 to-violet-600",
  },
  {
    icon: Palette,
    title: "Multiple Genres",
    description: "Choose from Fantasy, Sci-Fi, Mystery, or Horror to shape your narrative world.",
    gradient: "from-cyan-500 to-blue-600",
  },
  {
    icon: Download,
    title: "Save & Export",
    description: "Save your favorite stories and download them as text files to share or continue later.",
    gradient: "from-amber-500 to-orange-600",
  },
];

const stats = [
  { value: "4", label: "Genres" },
  { value: "3", label: "Continuations" },
  { value: "∞", label: "Possibilities" },
];

export default function HomePage() {
  return (
    <div className="relative">
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden">
        {/* Animated Background */}
        <div className="absolute inset-0 hero-gradient" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(139,92,246,0.15),transparent_70%)]" />

        {/* Floating Orbs */}
        <div className="absolute top-1/4 left-1/4 w-72 h-72 bg-primary/20 rounded-full blur-[100px] animate-float" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-secondary-teal/10 rounded-full blur-[120px] animate-float" style={{ animationDelay: "3s" }} />

        {/* Content */}
        <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="space-y-8"
          >
            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 text-sm text-secondary-violet"
            >
              <Zap className="w-4 h-4" />
              Powered by GPT Language Models
            </motion.div>

            {/* Heading */}
            <h1 className="font-poppins text-5xl sm:text-6xl lg:text-7xl font-bold leading-tight">
              Forge Your Story
              <br />
              <span className="gradient-text text-shadow-glow">With AI</span>
            </h1>

            {/* Subheading */}
            <p className="text-text-secondary text-lg sm:text-xl max-w-2xl mx-auto leading-relaxed">
              Enter a prompt, choose your genre, and watch as AI crafts immersive
              story continuations. Create epic adventures one chapter at a time.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
              <Link href="/generator" className="btn-primary text-lg px-8 py-4 group">
                <Sparkles className="w-5 h-5 mr-2 group-hover:rotate-12 transition-transform" />
                Start Generating
                <ChevronRight className="w-5 h-5 ml-1 group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link href="/about" className="btn-secondary text-lg px-8 py-4">
                <BookOpen className="w-5 h-5 mr-2" />
                Learn More
              </Link>
            </div>

            {/* Stats */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
              className="flex items-center justify-center gap-8 sm:gap-12 pt-8"
            >
              {stats.map((stat) => (
                <div key={stat.label} className="text-center">
                  <div className="font-poppins text-3xl font-bold gradient-text">
                    {stat.value}
                  </div>
                  <div className="text-text-muted text-sm mt-1">{stat.label}</div>
                </div>
              ))}
            </motion.div>
          </motion.div>
        </div>

        {/* Bottom fade */}
        <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-dark-bg to-transparent" />
      </section>

      {/* Features Section */}
      <section className="py-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="section-heading">
              Everything You Need to
              <span className="gradient-text ml-2">Create</span>
            </h2>
            <p className="text-text-secondary mt-4 max-w-xl mx-auto">
              Our AI story generator provides all the tools for crafting
              immersive, branching narratives across multiple genres.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {features.map((feature, i) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15 }}
                className="card group hover:scale-[1.03] transition-transform duration-300"
              >
                <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${feature.gradient} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}>
                  <feature.icon className="w-6 h-6 text-white" />
                </div>
                <h3 className="font-poppins text-xl font-semibold text-text-primary mb-2">
                  {feature.title}
                </h3>
                <p className="text-text-secondary text-sm leading-relaxed">
                  {feature.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 relative">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom,rgba(91,33,182,0.08),transparent_60%)]" />
        <div className="max-w-4xl mx-auto relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="section-heading">
              How It <span className="gradient-text">Works</span>
            </h2>
          </motion.div>

          <div className="space-y-8">
            {[
              {
                step: "01",
                title: "Enter Your Prompt",
                desc: "Write a starting prompt for your story. Set the scene, introduce characters, or describe a situation.",
                icon: "✍️",
              },
              {
                step: "02",
                title: "Choose & Generate",
                desc: "Select a genre and tweak generation settings. Hit Generate to receive 3 unique story continuations.",
                icon: "🎭",
              },
              {
                step: "03",
                title: "Continue & Save",
                desc: "Pick your favorite continuation and keep building. Save your story or download it anytime.",
                icon: "📖",
              },
            ].map((item, i) => (
              <motion.div
                key={item.step}
                initial={{ opacity: 0, x: i % 2 === 0 ? -30 : 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15 }}
                className="card flex items-start gap-6"
              >
                <div className="flex-shrink-0 w-14 h-14 rounded-xl bg-gradient-to-br from-primary to-secondary-violet flex items-center justify-center">
                  <span className="text-2xl">{item.icon}</span>
                </div>
                <div>
                  <div className="text-xs text-secondary-teal font-mono mb-1">STEP {item.step}</div>
                  <h3 className="font-poppins text-lg font-semibold text-text-primary mb-1">
                    {item.title}
                  </h3>
                  <p className="text-text-secondary text-sm">{item.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="max-w-3xl mx-auto text-center card !p-12 relative overflow-hidden"
        >
          <div className="absolute inset-0 hero-gradient opacity-20" />
          <div className="relative z-10 space-y-6">
            <Shield className="w-12 h-12 text-secondary-violet mx-auto" />
            <h2 className="font-poppins text-3xl font-bold text-text-primary">
              Ready to Begin Your Adventure?
            </h2>
            <p className="text-text-secondary max-w-lg mx-auto">
              Your epic story awaits. Jump in and start crafting tales that span
              worlds, genres, and imagination.
            </p>
            <Link href="/generator" className="btn-primary text-lg px-8 py-4 inline-flex">
              <Sparkles className="w-5 h-5 mr-2" />
              Start Writing Now
            </Link>
          </div>
        </motion.div>
      </section>
    </div>
  );
}
