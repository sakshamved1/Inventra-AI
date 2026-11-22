import React, { useState } from "react";
import { Link } from "react-router-dom";

const Landing = () => {
  const [consoleQuery, setConsoleQuery] = useState("What items are projected to hit low stock threshold next week?");
  const [consoleOutput, setConsoleOutput] = useState(
    "Based on incoming order velocity and replenishment lead times, 2 SKUs require priority reordering to avoid stockouts by Wednesday:"
  );
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  const handleConsoleSubmit = (e) => {
    e.preventDefault();
    if (!consoleQuery.trim()) return;
    setIsAnalyzing(true);
    setTimeout(() => {
      setConsoleOutput(
        `Analysis for "${consoleQuery}": Stock velocity analysis complete. All high-demand fulfillment nodes operational.`
      );
      setIsAnalyzing(false);
    }, 400);
  };

  return (
    <div className="min-h-screen bg-surface font-body text-on-surface antialiased selection:bg-primary/20 selection:text-primary">
      {/* Header */}
      <header className="fixed top-0 left-0 w-full z-50 bg-surface/80 backdrop-blur-xl shadow-[0_1px_8px_rgba(0,0,0,0.04)]">
        <div className="h-20 max-w-7xl mx-auto px-6 lg:px-12 flex items-center justify-between">
          <Link className="flex items-center gap-3 group" data-path="landing" to="/">
            <div className="w-10 h-10 rounded-xl bg-surface neo-raised flex items-center justify-center transition-transform group-hover:scale-105">
              <span className="material-symbols-outlined text-primary text-[24px]">view_in_ar</span>
            </div>
            <div className="flex flex-col">
              <span className="font-headline font-bold text-lg tracking-tight text-on-surface">
                Inventra <span className="text-primary">AI</span>
              </span>
            </div>
          </Link>

          <nav className="hidden md:flex items-center gap-8" data-active-classes="text-primary font-semibold">
            <a className="text-sm font-medium text-on-surface-variant hover:text-on-surface transition-colors" data-path="features" href="#features">
              Features
            </a>
            <Link className="text-sm font-medium text-on-surface-variant hover:text-on-surface transition-colors" data-path="platform" to="/inventory">
              Platform
            </Link>
            <Link className="text-sm font-medium text-on-surface-variant hover:text-on-surface transition-colors" data-path="ai-assistant" to="/ai-assistant">
              AI Assistant
            </Link>
            <Link className="text-sm font-medium text-on-surface-variant hover:text-on-surface transition-colors" data-path="solutions" to="/dashboard">
              Solutions
            </Link>
            <Link className="text-sm font-medium text-on-surface-variant hover:text-on-surface transition-colors" data-path="pricing" to="/dashboard">
              Pricing
            </Link>
          </nav>

          <div className="flex items-center gap-4">
            <Link
              className="hidden sm:inline-flex items-center justify-center px-4 py-2.5 rounded-xl text-sm font-medium text-on-surface-variant hover:text-on-surface transition-colors"
              data-path="sign-in"
              to="/login"
            >
              Sign In
            </Link>
            <Link
              className="inline-flex items-center justify-center px-5 py-2.5 rounded-xl text-sm font-medium bg-surface neo-raised text-primary hover:text-primary-container active:scale-[0.98] transition-all"
              data-path="sign-up"
              to="/register"
            >
              Get Started
            </Link>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="w-full pt-20 bg-surface">
        <div className="flex flex-col w-full">
          {/* Hero Section */}
          <section className="relative w-full px-6 lg:px-12 py-12 lg:py-20 overflow-hidden">
            {/* Ambient backdrops */}
            <div className="absolute -top-32 left-1/4 w-96 h-96 rounded-full bg-primary/10 blur-3xl pointer-events-none -z-10" />
            <div className="absolute top-1/3 -right-24 w-80 h-80 rounded-full bg-tertiary/10 blur-3xl pointer-events-none -z-10" />

            <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
              {/* Left Column: Copy & CTAs */}
              <div className="lg:col-span-7 flex flex-col items-start gap-6">
                {/* Eyebrow Pill */}
                <div className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-surface neo-raised text-xs font-semibold tracking-wide text-on-surface">
                  <span className="relative flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75" />
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-primary" />
                  </span>
                  <span className="text-on-surface-variant font-medium">Next-Gen Inventory Intelligence</span>
                  <span className="text-primary font-bold flex items-center gap-1">
                    <span className="material-symbols-outlined text-[14px]">auto_awesome</span> Powered by Gemini AI
                  </span>
                </div>

                {/* Headline */}
                <h1 className="font-headline font-bold text-4xl sm:text-5xl lg:text-6xl tracking-tight text-on-surface leading-[1.12]">
                  Smart Inventory Management <br className="hidden sm:inline" />
                  <span className="text-primary">with AI</span>
                </h1>

                {/* Subheadline */}
                <p className="font-body text-base sm:text-lg text-on-surface-variant max-w-xl leading-relaxed">
                  Automate stock tracking, predict supply shortages before they happen, and query your entire warehouse in real-time with natural language conversational AI.
                </p>

                {/* CTA Row */}
                <div className="flex flex-wrap items-center gap-4 pt-2 w-full sm:w-auto">
                  <Link
                    className="inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-2xl bg-primary text-on-primary font-semibold text-sm shadow-[0_8px_20px_rgba(99,102,241,0.35)] hover:bg-on-primary-fixed-variant active:scale-[0.98] transition-all"
                    data-path="sign-up"
                    to="/register"
                  >
                    <span>Get Started</span>
                    <span className="material-symbols-outlined text-[18px]">arrow_forward</span>
                  </Link>
                  <Link
                    className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-2xl bg-surface neo-raised text-on-surface font-semibold text-sm hover:text-primary active:shadow-[inset_4px_4px_8px_rgba(0,0,0,0.06),inset_-4px_-4px_8px_rgba(255,255,255,0.5)] transition-all"
                    data-path="platform"
                    to="/dashboard"
                  >
                    <span className="w-6 h-6 rounded-full bg-surface-container flex items-center justify-center text-primary">
                      <span className="material-symbols-outlined text-[16px]">play_arrow</span>
                    </span>
                    <span>Explore Live Demo</span>
                  </Link>
                </div>

                {/* Trust Indicator */}
                <div className="flex items-center gap-2 pt-1 text-xs text-on-surface-variant">
                  <span className="material-symbols-outlined text-primary text-[16px]">verified</span>
                  <span>No credit card required • Instant 14-day trial • Zero configuration setup</span>
                </div>
              </div>

              {/* Right Column: Visual Stage with 3D Centerpiece */}
              <div className="lg:col-span-5 relative flex justify-center items-center">
                <div className="relative w-full max-w-md lg:max-w-none p-4 rounded-3xl bg-surface neo-raised group">
                  <div className="relative rounded-2xl overflow-hidden bg-surface-container aspect-square flex items-center justify-center neo-inset">
                    <img
                      className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                      data-alt="Futuristic isometric 3D smart warehouse logistics platform rendered in clean soft neomorphic styling, translucent cyan cubes, autonomous guided vehicles on glowing data rails, central AI core ring pulsing with light, soft cool gray ambient lighting, minimal high-tech enterprise design"
                      src="https://lh3.googleusercontent.com/aida-public/AB6AXuAQdoArzFse75fcb0jvpTesTjUvtA44u19VbR8LHk9adraizVPkIU4y_sSlzQw9ObjR15huVtKNbXNOhHv4erptJnNBsc7oSRNuKkfxAzkdrcddEkn5JdBHqpbBYE7rzd5kCLXerEf6um5zeLtw46WBJQcGTglVvorCfsvIGO4u1tXnw1ovKoDkCU3hNjBQbB_yJRl1FTCdmGbv0FF43SlV5DalhLdCdIeOVoLdRs0OWYD3XUeBmY0GcCtfX6uMXRgqGG6FOrelxeI"
                      alt="Futuristic smart warehouse logistics platform"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-surface/60 via-transparent to-transparent pointer-events-none" />
                  </div>

                  {/* Micro Floating Pill 1: Stock Accuracy */}
                  <div className="absolute -top-4 -left-3 sm:-left-6 px-4 py-2.5 rounded-xl bg-surface neo-raised flex items-center gap-2.5 shadow-md">
                    <div className="w-8 h-8 rounded-lg bg-surface-container flex items-center justify-center text-primary">
                      <span className="material-symbols-outlined text-[18px]">verified_user</span>
                    </div>
                    <div className="flex flex-col">
                      <span className="text-[11px] font-medium text-on-surface-variant leading-none">Telemetry</span>
                      <span className="text-xs font-bold text-on-surface mt-0.5">99.4% Accuracy</span>
                    </div>
                  </div>

                  {/* Micro Floating Pill 2: Live Sync Status */}
                  <div className="absolute -bottom-4 -right-2 sm:-right-4 px-4 py-2.5 rounded-xl bg-surface neo-raised flex items-center gap-2.5 shadow-md">
                    <div className="w-2.5 h-2.5 rounded-full bg-primary animate-pulse" />
                    <div className="flex flex-col">
                      <span className="text-[11px] font-medium text-on-surface-variant leading-none">Cognitive Hub</span>
                      <span className="text-xs font-bold text-on-surface mt-0.5">Live Sync Active</span>
                    </div>
                    <span className="material-symbols-outlined text-primary text-[18px] ml-1">sync</span>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Metrics Ribbon */}
          <section className="w-full px-6 lg:px-12 py-10">
            <div className="max-w-7xl mx-auto p-6 sm:p-8 rounded-2xl bg-surface neo-raised grid grid-cols-2 md:grid-cols-4 gap-6 text-center divide-y md:divide-y-0 md:divide-x divide-transparent">
              <div className="flex flex-col items-center justify-center p-2">
                <span className="font-headline font-bold text-2xl sm:text-3xl text-on-surface">10,000+</span>
                <span className="text-xs sm:text-sm font-medium text-on-surface-variant mt-1">SKUs Monitored</span>
              </div>
              <div className="flex flex-col items-center justify-center p-2">
                <span className="font-headline font-bold text-2xl sm:text-3xl text-primary">&lt; 2s</span>
                <span className="text-xs sm:text-sm font-medium text-on-surface-variant mt-1">Query Latency</span>
              </div>
              <div className="flex flex-col items-center justify-center p-2">
                <span className="font-headline font-bold text-2xl sm:text-3xl text-on-surface">99.8%</span>
                <span className="text-xs sm:text-sm font-medium text-on-surface-variant mt-1">Forecast Precision</span>
              </div>
              <div className="flex flex-col items-center justify-center p-2">
                <span className="font-headline font-bold text-2xl sm:text-3xl text-primary">40%</span>
                <span className="text-xs sm:text-sm font-medium text-on-surface-variant mt-1">Waste Reduction</span>
              </div>
            </div>
          </section>

          {/* Feature Highlights Section (Tactile Cards) */}
          <section id="features" className="w-full px-6 lg:px-12 py-16 scroll-mt-24">
            <div className="max-w-7xl mx-auto flex flex-col gap-12">
              {/* Section Header */}
              <div className="flex flex-col items-center text-center max-w-2xl mx-auto gap-3">
                <span className="text-xs font-bold uppercase tracking-wider text-primary">Autonomous Architecture</span>
                <h2 className="font-headline font-bold text-3xl sm:text-4xl text-on-surface tracking-tight">
                  Engineered for Precision &amp; Scale
                </h2>
                <p className="font-body text-sm sm:text-base text-on-surface-variant">
                  Everything you need to orchestrate modern multi-channel inventory without manual audits or spreadsheet drift.
                </p>
              </div>

              {/* 3-Card Grid */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {/* Card 1: Dashboard */}
                <Link
                  to="/dashboard"
                  className="rounded-2xl bg-surface neo-raised p-7 flex flex-col justify-between gap-6 transition-transform hover:-translate-y-1 block text-left"
                >
                  <div className="flex flex-col gap-4">
                    <div className="w-12 h-12 rounded-xl bg-surface neo-inset flex items-center justify-center text-primary">
                      <span className="material-symbols-outlined text-[26px]">space_dashboard</span>
                    </div>
                    <h3 className="font-headline font-semibold text-xl text-on-surface">Operations Dashboard</h3>
                    <p className="text-sm text-on-surface-variant leading-relaxed">
                      Live inventory telemetry, stock velocity tracking, and health index scoring at a single glance with zero visual friction.
                    </p>
                  </div>
                  <div className="p-3.5 rounded-xl bg-surface-container-lowest neo-inset flex items-center justify-between text-xs">
                    <div className="flex items-center gap-2">
                      <span className="material-symbols-outlined text-primary text-[18px]">trending_up</span>
                      <span className="font-medium text-on-surface">Weekly Throughput</span>
                    </div>
                    <span className="font-bold text-primary">+12.4% Optimal</span>
                  </div>
                </Link>

                {/* Card 2: AI Insights */}
                <Link
                  to="/ai-assistant"
                  className="rounded-2xl bg-surface neo-raised p-7 flex flex-col justify-between gap-6 transition-transform hover:-translate-y-1 block text-left"
                >
                  <div className="flex flex-col gap-4">
                    <div className="w-12 h-12 rounded-xl bg-surface neo-inset flex items-center justify-center text-tertiary">
                      <span className="material-symbols-outlined text-[26px]">chat_bubble</span>
                    </div>
                    <h3 className="font-headline font-semibold text-xl text-on-surface">Conversational AI Insights</h3>
                    <p className="text-sm text-on-surface-variant leading-relaxed">
                      Ask questions about reorder points, low stock items, or seasonal projections in plain conversational English powered by Gemini API.
                    </p>
                  </div>
                  <div className="p-3.5 rounded-xl bg-surface-container-lowest neo-inset flex items-center justify-between text-xs">
                    <div className="flex items-center gap-2 truncate">
                      <span className="material-symbols-outlined text-tertiary text-[18px]">psychology</span>
                      <span className="font-medium text-on-surface truncate">&quot;Forecast surge for SKU-402&quot;</span>
                    </div>
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-tertiary-fixed text-on-tertiary-fixed">Gemini 1.5</span>
                  </div>
                </Link>

                {/* Card 3: Secure Audit */}
                <Link
                  to="/transactions"
                  className="rounded-2xl bg-surface neo-raised p-7 flex flex-col justify-between gap-6 transition-transform hover:-translate-y-1 block text-left"
                >
                  <div className="flex flex-col gap-4">
                    <div className="w-12 h-12 rounded-xl bg-surface neo-inset flex items-center justify-center text-primary">
                      <span className="material-symbols-outlined text-[26px]">format_image_left</span>
                    </div>
                    <h3 className="font-headline font-semibold text-xl text-on-surface">Secure Transactions &amp; Audit</h3>
                    <p className="text-sm text-on-surface-variant leading-relaxed">
                      Cryptographically verifiable ledger of stock movements, automated inbound/outbound approvals, and granular role permissions.
                    </p>
                  </div>
                  <div className="p-3.5 rounded-xl bg-surface-container-lowest neo-inset flex items-center justify-between text-xs">
                    <div className="flex items-center gap-2">
                      <span className="material-symbols-outlined text-primary text-[18px]">verified</span>
                      <span className="font-medium text-on-surface">Audit Ledger Status</span>
                    </div>
                    <span className="font-bold text-on-surface">100% Immutable</span>
                  </div>
                </Link>
              </div>
            </div>
          </section>

          {/* Interactive Mini Product Showcase / Live Preview Teaser */}
          <section className="w-full px-6 lg:px-12 py-12">
            <div className="max-w-5xl mx-auto rounded-3xl bg-surface neo-raised p-6 sm:p-10 flex flex-col gap-8">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <span className="text-xs font-bold uppercase tracking-wider text-primary">Interactive Command Console</span>
                  <h3 className="font-headline font-bold text-2xl text-on-surface mt-1">Prompt your warehouse in real time</h3>
                </div>
                <div className="flex items-center gap-2 self-start sm:self-auto">
                  <span className="w-3 h-3 rounded-full bg-primary" />
                  <span className="text-xs font-semibold text-on-surface-variant">Cognitive Engine Connected</span>
                </div>
              </div>

              {/* Neomorphic Search Console Input Frame */}
              <form onSubmit={handleConsoleSubmit} className="w-full p-4 sm:p-5 rounded-2xl bg-surface neo-inset flex items-center gap-4">
                <span className="material-symbols-outlined text-primary text-[24px]">terminal</span>
                <input
                  type="text"
                  value={consoleQuery}
                  onChange={(e) => setConsoleQuery(e.target.value)}
                  placeholder="Ask a question about your inventory..."
                  className="flex-1 font-mono text-sm sm:text-base text-on-surface font-medium bg-transparent focus:outline-none"
                />
                <button
                  type="submit"
                  disabled={isAnalyzing}
                  className="w-10 h-10 rounded-xl bg-surface neo-raised flex items-center justify-center text-primary hover:text-on-primary-fixed-variant active:scale-95 transition-all"
                  aria-label="Send Query"
                >
                  <span className="material-symbols-outlined text-[20px]">{isAnalyzing ? "autorenew" : "send"}</span>
                </button>
              </form>

              {/* Simulated AI Response Container */}
              <div className="rounded-2xl bg-surface-container-lowest neo-raised-sm p-6 flex flex-col gap-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2.5">
                    <div className="w-7 h-7 rounded-lg bg-primary flex items-center justify-center text-on-primary">
                      <span className="material-symbols-outlined text-[16px]">smart_toy</span>
                    </div>
                    <span className="text-xs font-bold text-on-surface">Inventra Copilot Analysis</span>
                  </div>
                  <span className="text-[11px] text-on-surface-variant">{isAnalyzing ? "Computing..." : "Computed in 184ms"}</span>
                </div>
                <p className="text-sm text-on-surface-variant leading-relaxed">
                  {consoleOutput}
                </p>

                {/* Mini Alert Rows */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
                  <div className="p-3.5 rounded-xl bg-surface neo-inset flex items-center justify-between">
                    <div className="flex flex-col">
                      <span className="text-xs font-bold text-on-surface">SKU-8921 (Optic Sensor)</span>
                      <span className="text-[11px] text-on-surface-variant">Current: 24 units • Lead: 5 days</span>
                    </div>
                    <span className="text-xs font-semibold px-2 py-1 rounded-md bg-error-container text-on-error-container">Critical</span>
                  </div>
                  <div className="p-3.5 rounded-xl bg-surface neo-inset flex items-center justify-between">
                    <div className="flex flex-col">
                      <span className="text-xs font-bold text-on-surface">SKU-3114 (Lithium Core)</span>
                      <span className="text-[11px] text-on-surface-variant">Current: 68 units • Lead: 3 days</span>
                    </div>
                    <span className="text-xs font-semibold px-2 py-1 rounded-md bg-primary-fixed text-on-primary-fixed-variant">Review</span>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Pre-Footer Conversion Card Banner */}
          <section className="w-full px-6 lg:px-12 py-16">
            <div className="max-w-7xl mx-auto rounded-3xl bg-inverse-surface text-inverse-on-surface p-8 sm:p-14 relative overflow-hidden flex flex-col md:flex-row items-center justify-between gap-8 shadow-xl">
              {/* Subtle Backlight within banner */}
              <div className="absolute -right-20 -bottom-20 w-80 h-80 rounded-full bg-primary/20 blur-3xl pointer-events-none" />
              <div className="flex flex-col gap-3 max-w-xl text-center md:text-left z-10">
                <span className="text-xs font-bold uppercase tracking-wider text-primary-fixed-dim">Instant Modernization</span>
                <h3 className="font-headline font-bold text-2xl sm:text-3xl text-inverse-on-surface">
                  Experience self-governing inventory operations today.
                </h3>
                <p className="text-sm text-secondary-fixed-dim leading-relaxed">
                  Join high-growth distribution hubs and modern retail operators using Inventra AI to prevent losses and eliminate guesswork.
                </p>
              </div>
              <div className="flex flex-col sm:flex-row items-center gap-4 z-10 w-full sm:w-auto">
                <Link
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-xl bg-primary text-on-primary font-semibold text-sm hover:bg-primary-container active:scale-[0.98] transition-all"
                  data-path="sign-up"
                  to="/register"
                >
                  <span>Get Started Free</span>
                  <span className="material-symbols-outlined text-[18px]">bolt</span>
                </Link>
                <Link
                  className="w-full sm:w-auto inline-flex items-center justify-center px-6 py-3.5 rounded-xl bg-surface/10 hover:bg-surface/20 text-inverse-on-surface text-sm font-medium transition-all"
                  data-path="solutions"
                  to="/dashboard"
                >
                  Schedule Walkthrough
                </Link>
              </div>
            </div>
          </section>
        </div>
      </main>

      {/* Footer */}
      <footer className="w-full bg-surface-container-low">
        <div className="max-w-7xl mx-auto px-6 lg:px-12 py-16">
          <div className="grid grid-cols-1 md:grid-cols-5 gap-12">
            <div className="md:col-span-2 flex flex-col gap-4">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-xl bg-surface neo-raised flex items-center justify-center">
                  <span className="material-symbols-outlined text-primary text-[20px]">view_in_ar</span>
                </div>
                <span className="font-headline font-bold text-lg tracking-tight text-on-surface">
                  Inventra <span className="text-primary">AI</span>
                </span>
              </div>
              <p className="text-sm text-on-surface-variant max-w-sm">
                Next-generation enterprise intelligent workspace powered by cutting-edge neural workflows and adaptive cognitive assistants.
              </p>
              <div className="inline-flex items-center gap-2.5 px-3 py-1.5 rounded-lg bg-surface neo-raised-sm w-fit text-xs font-medium text-on-surface-variant">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-primary" />
                </span>
                <span className="material-symbols-outlined text-primary text-[16px]">verified_user</span>
                <span>SOC-2 Type II Certified &amp; ISO 27001</span>
              </div>
            </div>

            <div className="flex flex-col gap-3">
              <span className="text-xs font-semibold uppercase tracking-wider text-on-surface">Product</span>
              <a className="text-sm text-on-surface-variant hover:text-on-surface transition-colors" data-path="features" href="#features">
                Features
              </a>
              <Link className="text-sm text-on-surface-variant hover:text-on-surface transition-colors" data-path="platform" to="/inventory">
                Platform
              </Link>
              <Link className="text-sm text-on-surface-variant hover:text-on-surface transition-colors" data-path="ai-assistant" to="/ai-assistant">
                AI Assistant
              </Link>
              <Link className="text-sm text-on-surface-variant hover:text-on-surface transition-colors" data-path="pricing" to="/dashboard">
                Pricing
              </Link>
            </div>

            <div className="flex flex-col gap-3">
              <span className="text-xs font-semibold uppercase tracking-wider text-on-surface">Resources</span>
              <Link className="text-sm text-on-surface-variant hover:text-on-surface transition-colors" data-path="solutions" to="/dashboard">
                Solutions
              </Link>
              <Link className="text-sm text-on-surface-variant hover:text-on-surface transition-colors" data-path="documentation" to="/dashboard">
                Documentation
              </Link>
              {/* Replaced missing API Reference & Status with existing Settings & Transactions routes */}
              <Link className="text-sm text-on-surface-variant hover:text-on-surface transition-colors" data-path="api-reference" to="/settings">
                Settings
              </Link>
              <Link className="text-sm text-on-surface-variant hover:text-on-surface transition-colors" data-path="status" to="/transactions">
                Transactions Ledger
              </Link>
            </div>

            <div className="flex flex-col gap-3">
              <span className="text-xs font-semibold uppercase tracking-wider text-on-surface">Connect</span>
              <div className="flex items-center gap-3">
                <Link className="w-9 h-9 rounded-xl bg-surface neo-raised flex items-center justify-center text-on-surface-variant hover:text-primary transition-colors" to="/ai-assistant" title="AI Chat">
                  <span className="material-symbols-outlined text-[18px]">chat</span>
                </Link>
                <Link className="w-9 h-9 rounded-xl bg-surface neo-raised flex items-center justify-center text-on-surface-variant hover:text-primary transition-colors" to="/products" title="Products Terminal">
                  <span className="material-symbols-outlined text-[18px]">terminal</span>
                </Link>
                <Link className="w-9 h-9 rounded-xl bg-surface neo-raised flex items-center justify-center text-on-surface-variant hover:text-primary transition-colors" data-path="support" to="/settings" title="Support & Settings">
                  <span className="material-symbols-outlined text-[18px]">support_agent</span>
                </Link>
              </div>
              <span className="text-xs text-on-surface-variant mt-2">Enterprise Grade Security</span>
            </div>
          </div>

          <div className="mt-12 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-xs text-on-surface-variant">© 2026 Inventra AI Technologies Inc. All rights reserved.</p>
            <div className="flex items-center gap-6">
              <Link className="text-xs text-on-surface-variant hover:text-on-surface transition-colors" data-path="privacy-policy" to="/settings">
                Privacy Policy
              </Link>
              <Link className="text-xs text-on-surface-variant hover:text-on-surface transition-colors" data-path="terms-of-service" to="/settings">
                Terms of Service
              </Link>
              <Link className="text-xs text-on-surface-variant hover:text-on-surface transition-colors" data-path="security" to="/settings">
                Security Overview
              </Link>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Landing;
