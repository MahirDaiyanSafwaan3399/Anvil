import Link from "next/link";

export default function LandingPage() {
  return (
    <div className="space-y-12 animate-in fade-in duration-700">
      <section className="space-y-6">
        <span className="inline-block px-2 py-1 bg-amber-500/10 text-amber-500 text-[11px] font-semibold inter-ui tracking-wider rounded-[4px]">
          IDEA VALIDATION FOR FOUNDERS
        </span>
        
        <h1 className="text-[40px] font-bold leading-tight mono-doc">
          Your idea hasn&apos;t survived<br />
          pressure yet.
        </h1>

        <hr className="border-t border-notion-border" />

        <div className="space-y-4">
          <p className="text-[15px] text-text-secondary mono-doc">
            Anvil walks you through a structured validation
            process, challenges your assumptions with AI, and
            produces a concrete 30/60/90 day roadmap based on
            your specific answers.
          </p>
          <p className="text-[15px] text-text-secondary mono-doc">
            No fluff. No encouragement. Just clarity.
          </p>
        </div>

        <div className="flex items-center gap-4 pt-4">
          <Link 
            href="/validate" 
            className="px-4 py-2 bg-amber-500 text-notion-bg text-[14px] font-bold inter-ui rounded-[4px] hover:bg-amber-600 transition-colors"
          >
            → Validate Your Idea
          </Link>
          <Link 
            href="/arena" 
            className="px-4 py-2 bg-transparent text-text-primary text-[14px] font-bold inter-ui rounded-[4px] hover:bg-notion-hover transition-colors"
          >
            View the Arena
          </Link>
        </div>
      </section>

      <hr className="border-t border-notion-border" />

      <section className="space-y-6">
        <header className="space-y-2">
          <p className="text-[11px] font-semibold text-text-secondary uppercase tracking-widest inter-ui">
            HOW IT WORKS
          </p>
          <h2 className="text-[20px] font-bold mono-doc">
            Four rounds. No shortcuts.
          </h2>
        </header>

        <div className="space-y-8">
          <div className="space-y-2">
            <h3 className="text-[16px] font-bold mono-doc">1. The Brief</h3>
            <p className="text-[15px] text-text-secondary mono-doc pl-6">
              Define your idea in plain language. Who it&apos;s for.
              What problem it solves.
            </p>
          </div>
          <div className="space-y-2">
            <h3 className="text-[16px] font-bold mono-doc">2. Market Reality</h3>
            <p className="text-[15px] text-text-secondary mono-doc pl-6">
              Who specifically has this problem. What it costs
              them. How they solve it today.
            </p>
          </div>
          <div className="space-y-2">
            <h3 className="text-[16px] font-bold mono-doc">3. Business Viability</h3>
            <p className="text-[15px] text-text-secondary mono-doc pl-6">
              How money moves. Who pays. Your unfair advantage.
            </p>
          </div>
          <div className="space-y-2">
            <h3 className="text-[16px] font-bold mono-doc">4. Founder Fit</h3>
            <p className="text-[15px] text-text-secondary mono-doc pl-6">
              Why you. Why now. What you know that others don&apos;t.
            </p>
          </div>
        </div>
      </section>

      <section className="py-8">
        <p className="text-[15px] text-text-secondary italic text-center mono-doc">
          Shallow answers get rejected.<br />
          The roadmap is earned, not given.
        </p>
      </section>

      <hr className="border-t border-notion-border" />

      <section className="space-y-8">
        <header className="space-y-2">
          <p className="text-[11px] font-semibold text-text-secondary uppercase tracking-widest inter-ui">
            WHAT YOU GET
          </p>
          <h2 className="text-[20px] font-bold mono-doc">
            A roadmap built from your answers, not a template.
          </h2>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="space-y-1">
            <span className="text-amber-500">◆</span>
            <span className="font-bold mono-doc text-[15px]"> Validation Score</span>
            <p className="text-[13px] text-text-secondary mono-doc">Four-dimension analysis of your thinking</p>
          </div>
          <div className="space-y-1">
            <span className="text-amber-500">◆</span>
            <span className="font-bold mono-doc text-[15px]"> 30/60/90 Roadmap</span>
            <p className="text-[13px] text-text-secondary mono-doc">Specific actions, metrics, and warnings</p>
          </div>
          <div className="space-y-1">
            <span className="text-amber-500">◆</span>
            <span className="font-bold mono-doc text-[15px]"> The Arena</span>
            <p className="text-[13px] text-text-secondary mono-doc">Publish and defend against other founders</p>
          </div>
        </div>
      </section>

      <hr className="border-t border-notion-border" />

      <section className="py-12 space-y-8 text-center">
        <h2 className="text-[20px] font-bold mono-doc">
          Ready to find out if your idea holds up?
        </h2>
        
        <div className="space-y-4">
          <Link 
            href="/validate" 
            className="inline-block px-8 py-3 bg-amber-500 text-notion-bg text-[16px] font-bold inter-ui rounded-[4px] hover:bg-amber-600 transition-colors"
          >
            Start Validation →
          </Link>
          <p className="text-[13px] text-text-subtle inter-ui">
            Takes 15-20 minutes. No account needed.
          </p>
        </div>
      </section>
    </div>
  );
}
