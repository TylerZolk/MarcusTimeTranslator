"use client";

import { useState } from "react";

const marcusTranslations: {
  keywords: string[];
  label: string;
  marcusTime: string;
  emoji: string;
  subtitle: string;
}[] = [
  {
    keywords: ["one sec", "1 sec", "one second", "1 second", "just a sec", "gimme a sec"],
    label: "one sec",
    marcusTime: "25–45 minutes",
    emoji: "⏳",
    subtitle: "He hasn't even started yet.",
  },
  {
    keywords: ["two secs", "2 secs", "two seconds", "2 seconds"],
    label: "two secs",
    marcusTime: "45 min – 1.5 hours",
    emoji: "🕐",
    subtitle: "Definitely go get lunch.",
  },
  {
    keywords: ["real quick", "really quick", "super quick"],
    label: "real quick",
    marcusTime: "1 – 2 hours",
    emoji: "🐌",
    subtitle: "Nothing about this will be quick.",
  },
  {
    keywords: ["5 min", "5 minutes", "five min", "five minutes"],
    label: "5 minutes",
    marcusTime: "1 – 3 hours",
    emoji: "🌅",
    subtitle: "You might as well watch a movie.",
  },
  {
    keywords: ["10 min", "10 minutes", "ten min", "ten minutes"],
    label: "10 minutes",
    marcusTime: "2 – 4 hours",
    emoji: "😴",
    subtitle: "Go take a nap. Seriously.",
  },
  {
    keywords: ["15 min", "15 minutes", "fifteen min", "fifteen minutes"],
    label: "15 minutes",
    marcusTime: "half a day",
    emoji: "🌄",
    subtitle: "Clear your afternoon.",
  },
  {
    keywords: ["30 min", "30 minutes", "thirty min", "thirty minutes", "half hour"],
    label: "30 minutes",
    marcusTime: "tomorrow... maybe",
    emoji: "📅",
    subtitle: "Don't make plans this week.",
  },
  {
    keywords: ["almost done", "almost finished", "almost there"],
    label: "almost done",
    marcusTime: "1 – 6 hours",
    emoji: "🔭",
    subtitle: '"Almost" is doing a lot of heavy lifting here.',
  },
  {
    keywords: ["be right back", "brb", "right back"],
    label: "be right back",
    marcusTime: "2 – 5 hours",
    emoji: "🚂",
    subtitle: "He's gone. He's just gone.",
  },
  {
    keywords: ["on my way", "omw", "heading over", "leaving now"],
    label: "on my way",
    marcusTime: "1 – 3 hours",
    emoji: "🗺️",
    subtitle: "He has not left yet.",
  },
  {
    keywords: ["one hour", "1 hour", "an hour"],
    label: "one hour",
    marcusTime: "the rest of the day",
    emoji: "🌌",
    subtitle: "Cancel your evening plans.",
  },
  {
    keywords: ["give me a minute", "one minute", "1 minute"],
    label: "one minute",
    marcusTime: "30 min – 1 hour",
    emoji: "⌛",
    subtitle: "He just remembered something else.",
  },
];

const funnyQuotes = [
  '"Time is relative. Especially Marcus\'s time."',
  '"The clock on his wall is purely decorative."',
  '"Marcus exists in his own spacetime continuum."',
  '"Einstein\'s theory of relativity was inspired by Marcus."',
  '"His watch runs on vibes, not minutes."',
];

export default function Home() {
  const [input, setInput] = useState("");
  const [result, setResult] = useState<(typeof marcusTranslations)[0] | null>(null);
  const [notFound, setNotFound] = useState(false);
  const [animating, setAnimating] = useState(false);
  const [quoteIndex] = useState(() => Math.floor(Math.random() * funnyQuotes.length));

  const translate = () => {
    const lower = input.toLowerCase().trim();
    if (!lower) return;

    setAnimating(true);
    setNotFound(false);
    setResult(null);

    setTimeout(() => {
      const found = marcusTranslations.find((t) =>
        t.keywords.some((k) => lower.includes(k))
      );
      if (found) {
        setResult(found);
      } else {
        setNotFound(true);
      }
      setAnimating(false);
    }, 600);
  };

  const handleKey = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") translate();
  };

  return (
    <main className="min-h-screen bg-[#0a0a0a] text-white overflow-hidden relative">
      <div
        className="pointer-events-none fixed inset-0 z-10 opacity-[0.03]"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")`,
          backgroundSize: "150px",
        }}
      />
      <div className="fixed top-[-20%] left-[-10%] w-[60vw] h-[60vw] rounded-full bg-amber-600 opacity-[0.06] blur-[120px] pointer-events-none" />
      <div className="fixed bottom-[-20%] right-[-10%] w-[50vw] h-[50vw] rounded-full bg-orange-500 opacity-[0.05] blur-[100px] pointer-events-none" />

      <div className="relative z-20 max-w-2xl mx-auto px-6 py-16">
        <div className="mb-16 text-center">
          <div className="inline-block mb-4">
            <span className="text-xs tracking-[0.4em] text-amber-500/70 uppercase font-mono">
              The Official
            </span>
          </div>
          <h1
            className="text-[clamp(4rem,15vw,9rem)] font-black leading-none tracking-tight mb-2"
            style={{ fontFamily: "'Georgia', serif", letterSpacing: "-0.03em" }}
          >
            <span className="text-white">MARCUS</span>
            <br />
            <span
              className="text-transparent"
              style={{ WebkitTextStroke: "2px rgba(251,191,36,0.7)" }}
            >
              TIME
            </span>
          </h1>
          <p className="text-zinc-500 font-mono text-sm mt-4">{funnyQuotes[quoteIndex]}</p>
          <div className="mt-6 flex items-center justify-center gap-3">
            <div className="h-px flex-1 bg-gradient-to-r from-transparent to-zinc-800" />
            <span className="text-zinc-600 text-xs font-mono uppercase tracking-widest">TRANSLATOR v∞</span>
            <div className="h-px flex-1 bg-gradient-to-l from-transparent to-zinc-800" />
          </div>
        </div>

        <div className="mb-10">
          <label className="block text-zinc-500 text-xs font-mono tracking-widest uppercase mb-3">
            What did Marcus say?
          </label>
          <div className="relative group">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKey}
              placeholder='"one sec", "10 minutes", "on my way"...'
              className="w-full bg-zinc-900/80 border border-zinc-800 rounded-none px-5 py-4 text-white placeholder-zinc-700 font-mono text-sm focus:outline-none focus:border-amber-600/60 transition-all duration-300 pr-36"
            />
            <button
              onClick={translate}
              className="absolute right-0 top-0 bottom-0 px-6 bg-amber-500 text-black font-black text-xs tracking-widest uppercase hover:bg-amber-400 transition-colors duration-200"
              style={{ fontFamily: "'Georgia', serif" }}
            >
              DECODE
            </button>
          </div>
          <p className="mt-2 text-zinc-700 text-xs font-mono">
            Press Enter or click Decode to translate Marcus-speak into real time
          </p>
        </div>

        {animating && (
          <div className="border border-zinc-800 bg-zinc-900/50 p-8 text-center">
            <div className="flex items-center justify-center gap-2">
              <div className="w-2 h-2 bg-amber-500 rounded-full animate-bounce" style={{ animationDelay: "0ms" }} />
              <div className="w-2 h-2 bg-amber-500 rounded-full animate-bounce" style={{ animationDelay: "150ms" }} />
              <div className="w-2 h-2 bg-amber-500 rounded-full animate-bounce" style={{ animationDelay: "300ms" }} />
            </div>
            <p className="text-zinc-600 text-xs font-mono mt-3">Consulting the Marcus Time Oracle...</p>
          </div>
        )}

        {!animating && result && (
          <div className="border border-zinc-800 bg-zinc-900/30 overflow-hidden" style={{ animation: "fadeIn 0.4s ease" }}>
            <div className="bg-amber-500/10 border-b border-zinc-800 px-5 py-3 flex items-center justify-between">
              <span className="text-amber-500/70 text-xs font-mono uppercase tracking-widest">Marcus said:</span>
              <span className="text-zinc-400 text-xs font-mono">&ldquo;{result.label}&rdquo;</span>
            </div>
            <div className="px-8 py-10 text-center">
              <div className="text-6xl mb-5">{result.emoji}</div>
              <p className="text-zinc-500 text-xs font-mono uppercase tracking-widest mb-3">
                In actual human time, this means:
              </p>
              <h2
                className="font-black text-amber-400 leading-none mb-4"
                style={{ fontFamily: "'Georgia', serif", fontSize: "clamp(2.5rem, 8vw, 5rem)" }}
              >
                {result.marcusTime}
              </h2>
              <p className="text-zinc-500 text-sm font-mono italic mt-3">{result.subtitle}</p>
            </div>
            <div className="border-t border-zinc-800 px-5 py-4 flex items-center gap-3">
              <div className="w-1.5 h-1.5 bg-amber-500 rounded-full flex-shrink-0 animate-pulse" />
              <p className="text-zinc-600 text-xs font-mono">
                These estimates are conservative. Real Marcus Time may vary by ±∞.
              </p>
            </div>
          </div>
        )}

        {!animating && notFound && (
          <div className="border border-zinc-800 bg-zinc-900/30 p-8 text-center">
            <div className="text-5xl mb-4">🤔</div>
            <p className="text-zinc-400 font-mono text-sm">Unknown Marcus phrase detected.</p>
            <p className="text-zinc-600 font-mono text-xs mt-2">
              Try: &ldquo;one sec&rdquo;, &ldquo;5 minutes&rdquo;, &ldquo;on my way&rdquo;, &ldquo;almost done&rdquo;...
            </p>
          </div>
        )}

        <div className="mt-16">
          <div className="flex items-center gap-3 mb-6">
            <div className="h-px flex-1 bg-zinc-800" />
            <span className="text-zinc-600 text-xs font-mono uppercase tracking-widest">Quick Reference</span>
            <div className="h-px flex-1 bg-zinc-800" />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            {marcusTranslations.slice(0, 8).map((t) => (
              <button
                key={t.label}
                onClick={() => {
                  setInput(t.label);
                  setResult(null);
                  setNotFound(false);
                  setAnimating(true);
                  setTimeout(() => {
                    setResult(t);
                    setAnimating(false);
                  }, 400);
                }}
                className="flex items-center justify-between px-4 py-3 border border-zinc-900 hover:border-zinc-700 bg-zinc-900/20 hover:bg-zinc-900/60 transition-all duration-200 text-left group"
              >
                <span className="text-zinc-500 group-hover:text-zinc-300 font-mono text-xs transition-colors">
                  &ldquo;{t.label}&rdquo;
                </span>
                <span className="text-amber-600/70 group-hover:text-amber-500 font-mono text-xs transition-colors">
                  {t.marcusTime} →
                </span>
              </button>
            ))}
          </div>
        </div>

        <div className="mt-20 text-center">
          <p className="text-zinc-800 text-xs font-mono">
            Built with love, frustration, and approximately 47 &ldquo;one secs&rdquo;
          </p>
          <p className="text-zinc-800 text-xs font-mono mt-1">
            © Marcus Time LLC — Est. &ldquo;5 minutes ago&rdquo; (3 years ago)
          </p>
        </div>
      </div>

      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(8px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </main>
  );
}
