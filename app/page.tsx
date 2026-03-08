"use client";

import { useState } from "react";

export default function Home() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("loading");

    try {
      const response = await fetch("/api/subscribe", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });

      if (response.ok) {
        setStatus("success");
        setEmail("");
      } else {
        setStatus("error");
      }
    } catch (error) {
      console.error("Subscribe error:", error);
      setStatus("error");
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-[#0f0e0c]">
      {/* Hero Section */}
      <div className="relative overflow-hidden">
        <div className="max-w-5xl mx-auto px-6 pt-16 pb-20 md:pt-24 md:pb-32 text-center">
          {/* Sloth Emoji */}
          <div className="text-7xl md:text-8xl mb-6 animate-bounce-slow">
            🦥
          </div>

          {/* Headline */}
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-black tracking-tight mb-6 leading-tight">
            So busy.
            <br />
            <span className="text-accent">So very, very busy.</span>
          </h1>

          {/* Subheadline */}
          <p className="text-lg md:text-xl text-secondary max-w-2xl mx-auto mb-12 leading-relaxed">
            Create realistic fake meetings on your calendar. Protect your time. Look important. 
            <span className="text-cream font-semibold"> Mo handles the rest.</span>
          </p>

          {/* Email Capture Form */}
          <div className="max-w-md mx-auto">
            {status === "success" ? (
              <div className="bg-accent/10 border border-accent/30 rounded-lg p-6 text-center">
                <div className="text-3xl mb-2">🦥</div>
                <p className="text-accent font-semibold mb-1">Mo approves.</p>
                <p className="text-sm text-secondary">Check your inbox for next steps.</p>
              </div>
            ) : (
              <>
                <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3">
                  <input
                    type="email"
                    placeholder="your@email.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    className="flex-1 px-5 py-4 rounded-lg bg-card border border-border text-cream placeholder:text-secondary/60 focus:outline-none focus:ring-2 focus:ring-accent/50 transition-all"
                  />
                  <button
                    type="submit"
                    disabled={status === "loading"}
                    className="px-8 py-4 bg-accent text-background font-bold rounded-lg hover:bg-accent/90 transition-all disabled:opacity-50 disabled:cursor-not-allowed whitespace-nowrap"
                  >
                    {status === "loading" ? "Mo's working..." : "Get Early Access"}
                  </button>
                </form>
                {status === "error" && (
                  <p className="text-xs text-red-400 mt-2">
                    Mo hit a snag. Try again?
                  </p>
                )}
              </>
            )}
            <p className="text-xs text-secondary/70 mt-3 italic">
              Free. No credit card. Mo doesn&apos;t judge.
            </p>
          </div>
        </div>
      </div>

      {/* How It Works */}
      <div className="max-w-5xl mx-auto px-6 pb-20 md:pb-32">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            How <span className="text-accent">Mo</span> protects your time
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {[
            {
              step: "1",
              title: "Pick a time",
              description: "Choose when you need to be 'unavailable'. Mo suggests a meeting name that sounds real.",
              emoji: "📅",
            },
            {
              step: "2",
              title: "Mo books it",
              description: "One click. It's on your Google Calendar. Status: In a Meeting. You're untouchable.",
              emoji: "🦥",
            },
            {
              step: "3",
              title: "Do your thing",
              description: "Nap. Walk. Think. Work on what actually matters. Your calendar says you're busy.",
              emoji: "✨",
            },
          ].map((item) => (
            <div
              key={item.step}
              className="bg-card border border-border rounded-xl p-8 hover:border-accent/30 transition-all"
            >
              <div className="text-4xl mb-4">{item.emoji}</div>
              <div className="text-xs font-mono text-accent mb-2 tracking-widest">
                STEP {item.step}
              </div>
              <h3 className="text-xl font-bold mb-3 text-cream">{item.title}</h3>
              <p className="text-secondary leading-relaxed">{item.description}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Social Proof / Trust Signal */}
      <div className="max-w-3xl mx-auto px-6 pb-20 md:pb-32 text-center">
        <div className="bg-card border border-border rounded-xl p-8 md:p-12">
          <div className="text-4xl mb-4">🦥</div>
          <p className="text-lg md:text-xl text-secondary italic leading-relaxed">
            "Finally, a tool that gets it. My calendar is my moat. Mo just made it deeper."
          </p>
          <p className="text-sm text-secondary/60 mt-4">— Every overbooked professional ever</p>
        </div>
      </div>

      {/* Footer */}
      <div className="border-t border-border">
        <div className="max-w-5xl mx-auto px-6 py-12 text-center">
          <div className="text-2xl mb-4">🦥</div>
          <p className="text-xs text-secondary/60 tracking-widest font-mono">
            SOBUSY.ME — CALENDAR PROTECTION — EST. 2026
          </p>
        </div>
      </div>
    </div>
  );
}
