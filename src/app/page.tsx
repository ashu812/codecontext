"use client";

import React, { useState, useEffect } from "react";
import {
  ArrowRight,
  MessageSquare,
  FileSearch,
  Zap,
  Layers,
  Code2,
  Cpu,
  ChevronRight,
  Menu,
  X,
  CheckCircle2,
} from "lucide-react";
import Link from "next/link";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?:
    | "default"
    | "destructive"
    | "outline"
    | "secondary"
    | "ghost"
    | "link";
  size?: "default" | "sm" | "lg" | "icon";
  children: React.ReactNode;
}

const Button: React.FC<ButtonProps> = ({
  children,
  variant = "default",
  size = "default",
  className = "",
  ...props
}) => {
  const baseStyles =
    "inline-flex items-center justify-center rounded-md text-sm font-medium transition-all duration-300 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-blue-500 disabled:pointer-events-none disabled:opacity-50 active:scale-95";

  const variants = {
    default: "bg-blue-600 text-white shadow-md shadow-blue-600/10 hover:bg-blue-500 hover:shadow-lg hover:shadow-blue-600/20",
    destructive: "bg-red-500 text-white shadow-sm hover:bg-red-500/90",
    outline:
      "border border-slate-800 bg-slate-950/40 text-slate-300 hover:bg-slate-905 hover:text-white hover:border-slate-700",
    secondary:
      "bg-slate-900 text-slate-100 shadow-sm hover:bg-slate-800",
    ghost: "hover:bg-slate-900 hover:text-white text-slate-400",
    link: "text-blue-400 underline-offset-4 hover:underline",
  };

  const sizes = {
    default: "h-9 px-4 py-2",
    sm: "h-8 rounded-md px-3 text-xs",
    lg: "h-12 rounded-md px-8 text-base",
    icon: "h-9 w-9",
  };

  return (
    <button
      className={`${baseStyles} ${variants[variant]} ${sizes[size]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
};

interface BadgeProps {
  children: React.ReactNode;
  variant?: "default" | "secondary" | "outline";
  className?: string;
}

const Badge: React.FC<BadgeProps> = ({
  children,
  variant = "default",
  className = "",
}) => {
  const variants = {
    default:
      "border-transparent bg-blue-600 text-white hover:bg-blue-500",
    secondary:
      "border-blue-500/20 bg-blue-950/40 text-blue-300 hover:bg-blue-950/60 backdrop-blur-xs",
    outline: "text-slate-300 border-slate-800 bg-slate-950/20",
  };
  return (
    <div
      className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold transition-colors focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 focus:outline-none ${variants[variant]} ${className}`}
    >
      {children}
    </div>
  );
};

interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
}

const Card: React.FC<CardProps> = ({ className = "", children, ...props }) => (
  <div
    className={`rounded-xl border border-slate-800/80 bg-slate-900/30 text-slate-100 shadow-md backdrop-blur-xs transition-all duration-300 hover:-translate-y-1 hover:border-blue-500/30 hover:shadow-[0_10px_30px_-10px_rgba(59,130,246,0.15)] ${className}`}
    {...props}
  >
    {children}
  </div>
);

const BlueGlowBackground = () => (
  <div className="absolute inset-0 -z-10 h-full w-full bg-slate-950 overflow-hidden">
    {/* Grid pattern with oklch-based fade */}
    <div className="absolute inset-0 bg-[linear-gradient(to_right,#0f172a_1px,transparent_1px),linear-gradient(to_bottom,#0f172a_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] opacity-70" />
    
    {/* Radial glowing orbs */}
    <div className="absolute top-[-10%] left-[-10%] h-[600px] w-[600px] rounded-full bg-blue-600/10 blur-[120px] pointer-events-none animate-pulse duration-[8000ms]" />
    <div className="absolute top-[30%] right-[-10%] h-[500px] w-[500px] rounded-full bg-indigo-600/10 blur-[120px] pointer-events-none" />
    <div className="absolute bottom-[-10%] left-[20%] h-[600px] w-[600px] rounded-full bg-cyan-600/10 blur-[120px] pointer-events-none" />
  </div>
);

const Spotlight = () => (
  <div className="pointer-events-none absolute -top-40 right-0 left-0 mx-auto h-[600px] w-full max-w-4xl bg-linear-to-b from-blue-500/15 via-indigo-500/5 to-transparent opacity-60 blur-3xl rounded-full"></div>
);

export default function Home() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToTop = () => window.scrollTo({ top: 0, behavior: "smooth" });

  return (
    <div className="relative min-h-screen w-full overflow-x-hidden bg-slate-950 font-sans text-slate-100 antialiased selection:bg-blue-600 selection:text-white">
      <BlueGlowBackground />
      <Spotlight />

      <header
        className={`fixed top-0 z-50 w-full transition-all duration-300 ${scrolled ? "border-b border-slate-900 bg-slate-950/75 backdrop-blur-md" : "bg-transparent"}`}
      >
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex h-16 items-center justify-between">
            <div
              className="flex cursor-pointer items-center gap-2 group"
              onClick={scrollToTop}
            >
              <img src="/logo.png" alt="logo" className="h-8 w-auto sm:h-9 transition-transform duration-300 group-hover:scale-105" />
              <span className="font-bold text-lg tracking-tight bg-linear-to-r from-blue-400 via-cyan-400 to-indigo-400 bg-clip-text text-transparent ml-1">
                Repo Mind
              </span>
            </div>

            {/* Desktop Nav */}
            <div className="hidden items-center gap-8 md:flex">
              <nav className="flex gap-6">
                <a
                  href="#"
                  className="text-sm font-medium text-slate-400 transition-colors hover:text-white"
                >
                  Features
                </a>
                <a
                  href="#how-it-works"
                  className="text-sm font-medium text-slate-400 transition-colors hover:text-white"
                >
                  How it Works
                </a>
                <a
                  href="/billing"
                  className="text-sm font-medium text-slate-400 transition-colors hover:text-white"
                >
                  Pricing
                </a>
              </nav>
              <div className="flex items-center gap-4 border-l border-slate-900 pl-6">
                <Link
                  href="/sign-in"
                  className="text-sm font-medium text-slate-300 hover:text-white transition-colors"
                >
                  Sign in
                </Link>
                <Button
                  size="sm"
                  onClick={() => (window.location.href = "/dashboard")}
                  className="rounded-full px-6 bg-linear-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 border-0"
                >
                  Dashboard
                </Button>
              </div>
            </div>

            {/* Mobile Menu Toggle */}
            <div className="md:hidden">
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="flex h-10 w-10 items-center justify-center rounded-lg transition-all duration-200 hover:bg-slate-900 active:scale-95"
                aria-label="Toggle menu"
              >
                <div className="relative h-5 w-5">
                  <span
                    className={`absolute left-0 block h-0.5 w-5 transform bg-slate-100 transition-all duration-300 ease-out ${
                      mobileMenuOpen ? "top-2 rotate-45" : "top-0.5"
                    }`}
                  />
                  <span
                    className={`absolute left-0 top-2 block h-0.5 w-5 bg-slate-100 transition-all duration-200 ${
                      mobileMenuOpen ? "opacity-0" : "opacity-100"
                    }`}
                  />
                  <span
                    className={`absolute left-0 block h-0.5 w-5 transform bg-slate-100 transition-all duration-300 ease-out ${
                      mobileMenuOpen ? "top-2 -rotate-45" : "top-3.5"
                    }`}
                  />
                </div>
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Nav Dropdown */}
        <div
          className={`absolute left-0 right-0 top-16 z-40 transform overflow-hidden border-b border-slate-900 bg-slate-950 transition-all duration-300 ease-out md:hidden ${
            mobileMenuOpen ? "max-h-64 opacity-100 shadow-xl shadow-black/40" : "max-h-0 border-b-0 opacity-0"
          }`}
        >
          <div className="container mx-auto px-4 py-3">
            <nav className="flex flex-col">
              <a
                href="#"
                className="rounded-md px-3 py-2 text-sm font-medium text-slate-300 transition-colors hover:bg-slate-900 hover:text-white"
                onClick={() => setMobileMenuOpen(false)}
              >
                Features
              </a>
              <a
                href="#how-it-works"
                className="rounded-md px-3 py-2 text-sm font-medium text-slate-300 transition-colors hover:bg-slate-900 hover:text-white"
                onClick={() => setMobileMenuOpen(false)}
              >
                How it Works
              </a>
              <a
                href="/billing"
                className="rounded-md px-3 py-2 text-sm font-medium text-slate-300 transition-colors hover:bg-slate-900 hover:text-white"
                onClick={() => setMobileMenuOpen(false)}
              >
                Pricing
              </a>
            </nav>
            <div className="mt-2 flex items-center gap-2 border-t border-slate-900 pt-3">
              <Link
                href="/sign-in"
                className="flex-1 rounded-md px-3 py-2 text-center text-sm font-medium text-slate-300 transition-colors hover:bg-slate-900 hover:text-white"
                onClick={() => setMobileMenuOpen(false)}
              >
                Sign in
              </Link>
              <Button
                size="sm"
                className="flex-1 justify-center rounded-md"
                onClick={() => (window.location.href = "/dashboard")}
              >
                Dashboard
              </Button>
            </div>
          </div>
        </div>
      </header>

      <main className="pt-24 sm:pt-32">
        {/* Hero Section */}
        <section className="relative container mx-auto px-4 pb-20 text-center sm:px-6 lg:px-8">
          <div className="animate-in fade-in slide-in-from-bottom-4 mx-auto max-w-5xl duration-1000">
            {/* Badge */}
            <div className="mb-8 flex justify-center">
              <Badge
                variant="secondary"
                className="gap-2 py-1 pr-4 pl-1.5 transition-colors border border-blue-500/20 hover:bg-blue-950/60"
              >
                <div className="flex h-5 w-5 items-center justify-center rounded-full bg-blue-600 text-white shadow-md shadow-blue-500/30">
                  <Zap className="h-3 w-3" />
                </div>
                <span className="tracking-wide text-blue-200">
                  AI-Powered Code Intelligence v2.0
                </span>
              </Badge>
            </div>

            {/* Main Heading with Gradient Text */}
            <h1 className="mb-8 text-5xl font-extrabold tracking-tight sm:text-6xl md:text-7xl lg:text-8xl leading-none">
              Your Developer Co-Pilot for{" "}
              <span className="bg-linear-to-r from-blue-400 via-cyan-400 to-indigo-400 bg-clip-text text-transparent">
                Complex Codebases
              </span>
            </h1>

            <p className="mx-auto mb-10 max-w-2xl text-lg leading-relaxed text-slate-400 sm:text-xl">
              Ask questions in natural language and get instant, contextual
              answers about your entire project. No more endless searching
              through files.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
              <Button
                size="lg"
                className="h-12 w-full rounded-full px-8 text-base shadow-lg shadow-blue-600/25 sm:w-auto hover:shadow-xl hover:shadow-blue-600/45 border-0"
                onClick={() => (window.location.href = "/dashboard")}
              >
                Get Started
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
              <Button
                variant="outline"
                size="lg"
                className="h-12 w-full rounded-full border-slate-800 px-8 text-base hover:bg-slate-900/60 hover:text-white sm:w-auto"
              >
                Learn More
              </Button>
            </div>

            {/* Glassmorphism Code Window */}
            <div className="relative mx-auto mt-20 max-w-4xl rounded-2xl border border-blue-500/10 bg-slate-900/40 p-2 shadow-[0_0_80px_-20px_rgba(59,130,246,0.25)] backdrop-blur-xl">
              <div className="overflow-hidden rounded-xl bg-slate-950 p-4 text-left font-mono text-sm shadow-inner sm:p-8 sm:text-base border border-slate-900">
                <div className="mb-4 flex gap-2 border-b border-slate-900 pb-4">
                  <div className="h-3 w-3 rounded-full bg-red-500/80 shadow-md shadow-red-500/20"></div>
                  <div className="h-3 w-3 rounded-full bg-yellow-500/80 shadow-md shadow-yellow-500/20"></div>
                  <div className="h-3 w-3 rounded-full bg-green-500/80 shadow-md shadow-green-500/20"></div>
                  <div className="ml-auto text-xs text-slate-500">
                    terminal &mdash; 80x24
                  </div>
                </div>
                <div className="space-y-3 font-light">
                  <div className="flex">
                    <span className="mr-4 w-6 text-right text-slate-700 select-none">
                      1
                    </span>
                    <span className="text-cyan-400">
                      $ repomind analyze --repo ./my-complex-project
                    </span>
                  </div>
                  <div className="flex">
                    <span className="mr-4 w-6 text-right text-slate-700 select-none">
                      2
                    </span>
                    <span className="text-slate-300">
                      Indexing 1,402 files...{" "}
                      <span className="text-slate-500">[Done 0.4s]</span>
                    </span>
                  </div>
                  <div className="flex">
                    <span className="mr-4 w-6 text-right text-slate-700 select-none">
                      3
                    </span>
                    <span className="text-slate-300">
                      Understanding dependency graph...{" "}
                      <span className="text-slate-500">[Done 0.2s]</span>
                    </span>
                  </div>
                  <div className="flex py-2">
                    <span className="mr-4 w-6 text-right text-slate-700 select-none">
                      4
                    </span>
                    <span className="flex items-center gap-2 text-white font-medium">
                      <span className="h-2 w-2 animate-ping rounded-full bg-cyan-400"></span>
                      User: &quot;Explain how the authentication middleware
                      handles JWT expiry&quot;
                    </span>
                  </div>
                  <div className="ml-9 flex rounded border-l-2 border-blue-500/30 bg-slate-900/50 p-3 pl-6 shadow-inner">
                    <span className="text-xs leading-relaxed text-slate-300">
                      Based on{" "}
                      <span className="text-cyan-400 underline underline-offset-2 hover:text-cyan-300 cursor-pointer">
                        /src/middleware/auth.ts
                      </span>{" "}
                      lines 45-82:
                      <br />
                      The middleware checks the `exp` claim. If expired, it
                      attempts to refresh using the `refreshToken` stored in
                      HttpOnly cookies before throwing a 401.
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Features Section (Bento Grid Style) */}
        <section className="container mx-auto px-4 py-24 sm:px-6 lg:px-8">
          <div className="mb-16 max-w-2xl">
            <h2 className="mb-4 text-3xl font-extrabold tracking-tight text-slate-100 sm:text-4xl">
              Built for scale &amp; complexity.
            </h2>
            <p className="text-lg text-slate-400">
              Our engine digests your entire repository to provide context-aware
              answers that simple LLMs miss.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {/* Large Card */}
            <Card className="group relative flex flex-col justify-between overflow-hidden p-8 md:col-span-2 border border-slate-800/80 bg-slate-900/30">
              <div className="absolute top-0 right-0 h-64 w-64 rounded-bl-full bg-linear-to-bl from-blue-600/5 to-transparent opacity-50 transition-transform duration-500 group-hover:scale-110"></div>
              <div>
                <div className="mb-6 inline-flex h-10 w-10 items-center justify-center rounded-lg border border-blue-500/20 bg-blue-950/40 text-blue-400 shadow-inner">
                  <MessageSquare className="h-5 w-5" />
                </div>
                <h3 className="mb-2 text-xl font-bold text-slate-100">
                  Natural Language Queries
                </h3>
                <p className="max-w-md text-slate-400">
                  Stop grepping. Ask &quot;How does the payment retry logic
                  work?&quot; and get a plain English explanation with pointers.
                </p>
              </div>
              <div className="mt-8 flex gap-2">
                <Badge
                  variant="secondary"
                  className="border border-blue-500/10 bg-blue-950/30 text-blue-300"
                >
                  Semantic Search
                </Badge>
                <Badge
                  variant="secondary"
                  className="border border-blue-500/10 bg-blue-950/30 text-blue-300"
                >
                  Context Aware
                </Badge>
              </div>
            </Card>

            {/* Tall Card with Pretty Code Snippet */}
            <Card className="group border-indigo-500/20 bg-slate-950 p-8 text-white md:row-span-2 flex flex-col justify-between">
              <div>
                <div className="mb-6 inline-flex h-10 w-10 items-center justify-center rounded-lg bg-indigo-950/50 text-indigo-400 border border-indigo-500/20 shadow-inner">
                  <Layers className="h-5 w-5" />
                </div>
                <h3 className="mb-2 text-xl font-bold text-slate-100">Traceable Insights</h3>
                <p className="mb-8 text-slate-400">
                  No hallucinations. Every answer is cited with direct links to
                  the specific lines of code.
                </p>
              </div>
              <div className="relative h-44 w-full overflow-hidden rounded-lg border border-slate-800 bg-slate-900/50 p-4 font-mono text-xs shadow-inner">
                <div className="space-y-1 text-slate-400">
                  <div className="text-yellow-500/80">{`{`}</div>
                  <div className="pl-4">
                    <span className="text-blue-400">&quot;file&quot;</span>:{" "}
                    <span className="text-cyan-400">
                      &quot;payment_svc.ts&quot;
                    </span>
                    ,
                  </div>
                  <div className="pl-4">
                    <span className="text-blue-400">&quot;context&quot;</span>:{" "}
                    <span className="text-cyan-400">
                      &quot;retry logic&quot;
                    </span>
                    ,
                  </div>
                  <div className="pl-4">
                    <span className="text-blue-400">&quot;lines&quot;</span>: [
                    <span className="text-indigo-400">120</span>,{" "}
                    <span className="text-indigo-400">145</span>],
                  </div>
                  <div className="pl-4">
                    <span className="text-blue-400">
                      &quot;confidence&quot;
                    </span>
                    : <span className="text-indigo-400">0.98</span>
                  </div>
                  <div className="text-yellow-500/80">{`}`}</div>
                </div>
                <div className="absolute right-3 bottom-3 text-[10px] text-slate-600 font-sans">
                  source_map.json
                </div>
              </div>
            </Card>

            {/* Regular Card 3 */}
            <Card className="group relative overflow-hidden p-8 border border-slate-800/80 bg-slate-900/30">
              <div className="absolute -top-4 -right-4 h-24 w-24 rounded-full bg-cyan-600/5 blur-2xl transition-colors group-hover:bg-cyan-600/10"></div>
              <div className="relative z-10">
                <div className="mb-6 inline-flex h-10 w-10 items-center justify-center rounded-lg border border-cyan-500/20 bg-cyan-950/40 text-cyan-400 shadow-inner">
                  <FileSearch className="h-5 w-5" />
                </div>
                <h3 className="mb-2 text-xl font-bold text-slate-100">
                  GitHub Integration
                </h3>
                <p className="text-slate-400 text-sm leading-relaxed">
                  Connect any public or private GitHub repository. Your codebase is 
                  instantly indexed and ready for exploration.
                </p>
              </div>
            </Card>

            {/* Regular Card 4 */}
            <Card className="group relative overflow-hidden p-8 border border-slate-800/80 bg-slate-900/30">
              <div className="absolute -top-4 -right-4 h-24 w-24 rounded-full bg-indigo-600/5 blur-2xl transition-colors group-hover:bg-indigo-600/10"></div>
              <div className="relative z-10">
                <div className="mb-6 inline-flex h-10 w-10 items-center justify-center rounded-lg border border-indigo-500/20 bg-indigo-950/40 text-indigo-400 shadow-inner">
                  <Zap className="h-5 w-5" />
                </div>
                <h3 className="mb-2 text-xl font-bold text-slate-100">
                  Credit-Based Pricing
                </h3>
                <p className="text-slate-400 text-sm leading-relaxed">
                  Pay only for what you use. No subscriptions, no hidden fees. 
                  Purchase credits and use them whenever you need.
                </p>
              </div>
            </Card>
          </div>
        </section>

        {/* Steps Section */}
        <section
          className="border-y border-slate-900 bg-slate-950/40 py-24"
          id="how-it-works"
        >
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="mb-16 text-center">
              <h2 className="mb-4 text-3xl font-extrabold tracking-tight sm:text-4xl text-slate-100">
                How it Works
              </h2>
              <p className="text-slate-400">
                Simple integration. Powerful results.
              </p>
            </div>

            <div className="relative grid gap-8 md:grid-cols-3">
              {/* Connecting Line (Desktop) */}
              <div className="absolute top-12 right-[16%] left-[16%] -z-10 hidden h-[2px] bg-linear-to-r from-blue-500/20 via-indigo-500/40 to-blue-500/20 md:block"></div>

              {[
                {
                  title: "Connect",
                  desc: "Link your GitHub repository",
                  icon: Code2,
                },
                { title: "Analyze", desc: "AI indexes your codebase", icon: Cpu },
                {
                  title: "Ask",
                  desc: "Get contextual answers",
                  icon: MessageSquare,
                },
              ].map((step, i) => (
                <div
                  key={i}
                  className="flex flex-col items-center bg-white/0 text-center md:bg-transparent"
                >
                  <div className="mb-6 flex h-24 w-24 items-center justify-center rounded-full border-4 border-slate-950 bg-slate-900 text-blue-400 shadow-xl shadow-blue-900/10 ring-1 ring-blue-500/20 transition-transform duration-300 hover:scale-105">
                    <step.icon className="h-8 w-8" />
                  </div>
                  <h3 className="mb-2 text-lg font-bold text-slate-100">
                    {step.title}
                  </h3>
                  <p className="text-sm text-slate-400 max-w-xs">{step.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section (Inverted) */}
        <section className="container mx-auto px-4 py-24 sm:px-6 lg:px-8">
          <div className="relative overflow-hidden rounded-3xl bg-linear-to-br from-blue-950/30 via-slate-900/50 to-indigo-950/30 border border-blue-500/10 px-6 py-24 text-center shadow-2xl shadow-blue-950/20 sm:px-16">
            {/* Abstract background shapes */}
            <div className="absolute top-0 right-0 -mt-20 -mr-20 h-80 w-80 rounded-full bg-blue-500/10 opacity-40 blur-3xl"></div>
            <div className="absolute bottom-0 left-0 -mb-20 -ml-20 h-80 w-80 rounded-full bg-indigo-500/10 opacity-40 blur-3xl"></div>

            <div className="relative z-10 mx-auto max-w-3xl">
              <h2 className="mb-6 text-3xl font-extrabold tracking-tight text-white sm:text-4xl md:text-5xl">
                Ready to understand your codebase?
              </h2>
              <p className="mx-auto mb-10 max-w-xl text-lg text-slate-300">
                Stop wasting hours searching through files. Connect your repository 
                and start asking questions in natural language.
              </p>
              <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
                <Button
                  size="lg"
                  className="h-12 rounded-full bg-white text-slate-950 hover:bg-slate-100 shadow-md shadow-white/5 border-0 hover:scale-102"
                  onClick={() => (window.location.href = "/dashboard")}
                >
                  Get Started Now
                </Button>
                <div className="flex items-center gap-2 text-sm text-slate-400 sm:ml-4">
                  <CheckCircle2 className="h-4 w-4 text-cyan-400" />
                  <span>Pay-as-you-go credits</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-slate-400">
                  <CheckCircle2 className="h-4 w-4 text-cyan-400" />
                  <span>No subscriptions</span>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-900 bg-slate-950 py-12">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-center justify-between gap-6 md:flex-row">
            <div className="flex items-center gap-2">
              <img src="/logo.png" alt="logo" className="h-7 w-auto" />
              <span className="font-bold text-base tracking-tight bg-linear-to-r from-blue-400 to-indigo-400 bg-clip-text text-transparent">
                Repo Mind
              </span>
            </div>
            <div className="flex flex-wrap justify-center gap-x-8 gap-y-4 text-sm text-slate-400 md:justify-end">
              <a href="#" className="transition-colors hover:text-white">
                Privacy Policy
              </a>
              <a href="#" className="transition-colors hover:text-white">
                Terms of Service
              </a>
              <a href="#" className="transition-colors hover:text-white">
                Twitter
              </a>
              <a href="#" className="transition-colors hover:text-white">
                GitHub
              </a>
            </div>
            <p className="text-xs text-slate-500">© 2025 Repo Mind Inc. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
