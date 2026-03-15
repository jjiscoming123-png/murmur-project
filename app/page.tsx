"use client";
import Logo from "@/components/Logo";
const WHISPERS = [
  { text: "They're moving the peg tonight.", source: "Unnamed source, 2:47am" },
  { text: "The whale wallet just split into 40 addresses.", source: "On-chain observer" },
  { text: "Insider at [redacted] said the announcement is Thursday.", source: "Group chat screenshot" },
  { text: "The market maker pulled liquidity 3 minutes before.", source: "DEX analytics" },
  { text: "Nobody's talking about it. That's how you know.", source: "Anon" },
  { text: "Check the GitHub commits. Something's coming.", source: "Dev community" },
];

export default function Page() {
  return (
    <>
      <nav className="fixed top-0 inset-x-0 z-50 bg-[var(--color-bg)]/80 backdrop-blur-sm border-b border-[var(--color-border)] px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-2"><Logo size={22} /><span className="text-[11px] font-semibold text-[var(--color-silver)]/50 tracking-wider">MURMUR</span></div>
        <a href="https://x.com/themurmur_" target="_blank" rel="noopener noreferrer" className="text-[11px] font-semibold text-black bg-[var(--color-silver)] px-4 py-1.5 rounded-full hover:bg-[var(--color-silver-dim)] transition-colors">Listen</a>
      </nav>

      <section className="min-h-[100svh] flex items-center justify-center px-6 pt-16 relative">
        <div className="absolute top-[20%] left-1/2 -translate-x-1/2 w-[400px] h-[400px] bg-[var(--color-silver)]/[0.02] blur-[180px] rounded-full pointer-events-none" />
        <div className="max-w-lg text-center relative z-10">
          {/* Soundwave visualization */}
          <div className="flex items-end justify-center gap-[3px] h-12 mb-8 anim-up d1">
            {[8,14,22,30,24,18,28,20,12,26,16,10,20,14,8].map((h,i) => (
              <div key={i} className="wave-bar" style={{ height: `${h}px`, animationDelay: `${i*0.1}s` }} />
            ))}
          </div>
          <p className="text-[10px] text-[var(--color-silver)]/40 tracking-[0.3em] uppercase mb-4 anim-up d1">Listen Closely</p>
          <h1 className="text-5xl md:text-6xl font-bold text-white mb-4 anim-up d2 leading-tight tracking-tight">
            Whispers move<br /><span className="text-[var(--color-silver)]">markets.</span>
          </h1>
          <p className="text-[var(--color-muted)] mb-8 anim-up d3 leading-relaxed max-w-sm mx-auto">
            Markets don&apos;t move on headlines. They move on what was said in a group chat at 3am that nobody screenshotted.
          </p>
        </div>
      </section>

      <section className="py-16 md:py-24 px-6 border-t border-[var(--color-border)]">
        <div className="max-w-lg mx-auto">
          <p className="text-[10px] text-[var(--color-silver)]/30 tracking-[0.3em] uppercase mb-3">Intercepted</p>
          <h2 className="text-2xl font-bold text-white mb-8">What They&apos;re Whispering</h2>
          <div className="space-y-3">
            {WHISPERS.map((w, i) => (
              <div key={i} className="whisper-card">
                <p className="text-sm text-[var(--color-text)] italic mb-2">&ldquo;{w.text}&rdquo;</p>
                <p className="text-[10px] text-[var(--color-silver)]/30">— {w.source}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24 px-6 bg-[var(--color-surface)] border-t border-[var(--color-border)]">
        <div className="max-w-xl mx-auto space-y-12">
          {[
            { t: "Headlines are the exhaust.", d: "By the time it's on CNBC, it's over. The real signal was in a Telegram group three days ago that got deleted. MURMUR lives in the space between rumor and reality." },
            { t: "The signal is in the silence.", d: "When nobody's talking about something, that's the signal. The loudest alpha is the thing everyone's ignoring. Murmurs are quiet for a reason." },
            { t: "Every market crash started as a whisper.", d: "Someone knew. Someone always knew. They didn't shout it — they whispered it to the right people. MURMUR is what happens when you stop reading and start listening." },
          ].map((item, i) => (
            <div key={i} className="group pl-5 border-l-2 border-[var(--color-silver)]/10 hover:border-[var(--color-silver)]/30 transition-colors">
              <h3 className="text-lg font-bold text-white mb-2 group-hover:text-[var(--color-silver)] transition-colors">{item.t}</h3>
              <p className="text-sm text-[var(--color-muted)] leading-relaxed">{item.d}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="py-20 md:py-28 px-6 text-center border-t border-[var(--color-border)]">
        <h2 className="text-3xl font-bold text-white mb-3">Can you <span className="text-[var(--color-silver)]">hear it?</span></h2>
        <p className="text-sm text-[var(--color-muted)] mb-8 max-w-sm mx-auto">If you have to ask what they&apos;re saying, you&apos;re not listening closely enough.</p>
        <a href="https://x.com/themurmur_" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-sm font-semibold text-black bg-[var(--color-silver)] px-6 py-3 rounded-full hover:bg-[var(--color-silver-dim)] transition-colors"><span>𝕏</span> Listen In</a>
      </section>

      <footer className="border-t border-[var(--color-border)] py-6 px-6 flex items-center justify-between">
        <div className="flex items-center gap-2"><Logo size={14} /><span className="text-[9px] text-[var(--color-silver)]/20">MURMUR</span></div>
        <p className="text-[9px] text-[var(--color-muted)]/30 italic">...did you hear that?</p>
      </footer>
    </>
  );
}
