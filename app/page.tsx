"use client";

import { useState, useEffect } from "react";
import {
  MessageCircle,
  Users,
  Lock,
  Shield,
  Heart,
  GitBranch,
  Sun,
  Moon,
  Phone,
  Globe,
  Video,
} from "lucide-react";
import { useRouter } from "next/navigation";
import { useTheme } from "next-themes";
import { FeatureCard } from "@/components/Feature";

export default function LandingPage() {
  const router = useRouter();
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  if (!mounted) return null;

  return (
    <div className="min-h-screen bg-background text-foreground transition-colors duration-500">
      {/* Navbar */}
      <nav className="px-6 py-4 flex items-center justify-between sticky top-0 z-50 backdrop-blur-md bg-background/80 border-b border-border/10">
        <div
          className="flex items-center gap-2 cursor-pointer select-none"
          onClick={() => router.push("/")}
        >
          <MessageCircle className="w-7 h-7 text-primary" />
          <span className="text-2xl font-semibold tracking-tight">Post</span>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
            className="p-2 rounded-full hover:bg-muted/50 transition"
            aria-label="Toggle theme"
          >
            {theme === "dark" ? (
              <Sun className="w-5 h-5 text-yellow-400" />
            ) : (
              <Moon className="w-5 h-5 text-indigo-500" />
            )}
          </button>
          <button
            onClick={() => router.push("/login")}
            className="px-4 py-2 rounded-lg font-medium hover:bg-muted/70 transition-colors"
          >
            Login
          </button>
          <button
            onClick={() => router.push("/signup")}
            className="px-5 py-2 bg-primary text-primary-foreground rounded-lg font-semibold hover:opacity-90 transition"
          >
            Sign Up
          </button>
        </div>
      </nav>

      {/* Hero */}
      <section className="container mx-auto px-6 py-24 text-center">
        <h1 className="text-5xl sm:text-6xl font-extrabold mb-6 leading-tight">
          The Messaging Platform{" "}
          <span className="text-primary">Built for Humans</span> — Not for Profit
        </h1>
        <p className="text-lg sm:text-xl text-muted-foreground max-w-3xl mx-auto mb-10">
          100% open-source, privacy-first, and ad-free. Post gives you full
          control over your data and communication — forever free.
        </p>
        <button
          onClick={() => router.push("/signup")}
          className="px-8 py-4 bg-primary text-primary-foreground rounded-xl font-bold text-lg hover:opacity-90 transition shadow-lg"
        >
          Get Started Free
        </button>
      </section>

      {/* Why Section */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-6 text-center">
          <h2 className="text-3xl font-bold mb-4">Why Post Exists</h2>
          <p className="text-muted-foreground max-w-3xl mx-auto text-lg">
            Most chat apps trade your privacy for profit.{" "}
            <span className="font-medium text-foreground">
              Post was built to restore trust in digital communication —
            </span>{" "}
            a place where your conversations are truly yours. No ads. No
            tracking. No compromises.
          </p>
        </div>
      </section>

      {/* Core Features */}
      <section className="container mx-auto px-6 py-24">
        <h2 className="text-3xl font-bold text-center mb-12">
          Powerful Features, Simple Experience
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
          <FeatureCard
            icon={<MessageCircle className="w-10 h-10 mb-4 mx-auto text-primary" />}
            title="Instant Messaging"
            desc="Send texts, files, and media securely and instantly."
          />
          <FeatureCard
            icon={<Users className="w-10 h-10 mb-4 mx-auto text-primary" />}
            title="Group Chats"
            desc="Create or join groups with full control and moderation tools."
          />
          <FeatureCard
            icon={<Phone className="w-10 h-10 mb-4 mx-auto text-primary" />}
            title="Voice & Video Calls"
            desc="Crystal-clear communication with optional noise suppression."
          />
          <FeatureCard
            icon={<Lock className="w-10 h-10 mb-4 mx-auto text-primary" />}
            title="End-to-End Encryption"
            desc="Your messages are only visible to you and your recipient."
          />
          <FeatureCard
            icon={<Globe className="w-10 h-10 mb-4 mx-auto text-primary" />}
            title="Cross-Device Sync"
            desc="Access all your chats from any device securely."
          />
          <FeatureCard
            icon={<Heart className="w-10 h-10 mb-4 mx-auto text-primary" />}
            title="Free Forever"
            desc="No ads, no paywalls — just privacy-focused communication."
          />
        </div>
      </section>

      {/* Privacy */}
      <section className="py-20 bg-muted/20 text-center">
        <h2 className="text-3xl font-bold mb-6">Privacy You Can Trust</h2>
        <p className="text-muted-foreground max-w-3xl mx-auto mb-12 text-lg">
          Your data stays yours. Export, delete, or move it anytime.
          Post never tracks or sells your information. Built with open-source
          transparency and verified encryption.
        </p>
        <Shield className="w-16 h-16 text-primary mx-auto" />
      </section>

      {/* Open Source */}
      <section className="container mx-auto px-6 py-24 text-center">
        <GitBranch className="w-14 h-14 mx-auto mb-6 text-primary" />
        <h2 className="text-3xl font-bold mb-4">Built in the Open</h2>
        <p className="text-muted-foreground max-w-3xl mx-auto text-lg mb-10">
          Post is fully open-source. Review the code, suggest features, or
          contribute directly. Together, we build a better way to communicate.
        </p>
        <button
          onClick={() => window.open("https://github.com", "_blank")}
          className="px-6 py-3 bg-primary text-primary-foreground rounded-lg font-medium hover:opacity-90 transition"
        >
          View on GitHub
        </button>
      </section>

      {/* CTA */}
      <section className="py-20 bg-muted/30 text-center">
        <h2 className="text-4xl font-bold mb-4 bg-gradient-to-r from-primary to-indigo-500 bg-clip-text text-transparent">
          Ready to Take Control?
        </h2>
        <p className="text-lg text-muted-foreground mb-8">
          Join Post — the privacy-first messenger made for real people, not
          profits.
        </p>
        <button
          onClick={() => router.push("/signup")}
          className="px-10 py-4 bg-primary text-primary-foreground rounded-xl font-bold text-lg hover:opacity-90 transition shadow-lg"
        >
          Create Free Account
        </button>
      </section>

      {/* Footer */}
      <footer className="py-8 text-center text-sm text-muted-foreground">
        <p>© {new Date().getFullYear()} Post — Open-source messaging for everyone.</p>
        <p className="mt-1 italic">“Your chats. Your rules.”</p>
      </footer>
    </div>
  );
}
