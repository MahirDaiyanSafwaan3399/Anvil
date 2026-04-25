import Link from "next/link";
import { clsx } from "clsx";
import { 
  Zap, 
  ShieldCheck, 
  Target, 
  BarChart3, 
  ArrowRight, 
  Flame,
  Scale,
  Compass
} from "lucide-react";

export default function LandingPage() {
  return (
    <div className="space-y-32 pb-40 animate-in fade-in duration-1000">
      {/* Hero Section */}
      <section className="min-h-[80vh] flex flex-col justify-center relative pt-12 pb-12 md:py-0">
        <div className="space-y-8">
          <div className="space-y-4">
            <span className="inline-block px-4 py-1.5 bg-black text-white text-[12px] font-black inter-ui tracking-[0.2em] uppercase brutal-shadow-sm">
              ANVIL 1.0
            </span>
            
            <h1 className="text-[60px] md:text-[84px] lg:text-[96px] font-black leading-[0.85] mono-doc uppercase tracking-tighter">
              YOUR IDEA <br />
              HASN&apos;T <br />
              SURVIVED <br />
              <span className="text-amber-500">PRESSURE</span> YET.
            </h1>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12 items-center">
            <div className="space-y-8">
              <p className="text-[18px] md:text-[20px] font-medium text-text-secondary mono-doc leading-relaxed max-w-md">
                Anvil is a high-friction validation engine. We build <span className="text-black font-black underline decoration-amber-500 decoration-4">conviction</span> through rigorous AI interrogation.
              </p>
              
              <div className="flex flex-wrap items-center gap-4 md:gap-6">
                <Link 
                  href="/validate" 
                  className="px-8 py-4 md:px-10 md:py-5 bg-amber-500 text-black text-[16px] md:text-[18px] font-black inter-ui brutal-btn uppercase tracking-tight"
                >
                  Enter the Forge →
                </Link>
                <Link 
                  href="/arena" 
                  className="px-8 py-4 md:px-10 md:py-5 bg-white text-black text-[16px] md:text-[18px] font-black inter-ui brutal-btn uppercase tracking-tight"
                >
                  The Arena
                </Link>
              </div>
            </div>

            <div className="hidden md:block relative">
              <div className="absolute -top-10 -right-10 w-48 h-48 bg-amber-500/10 rounded-full blur-3xl animate-pulse" />
              <div className="p-6 md:p-8 bg-white border-4 border-black brutal-shadow rotate-2 hover:rotate-0 transition-transform duration-500 max-w-[340px]">
                <p className="text-[11px] font-black text-amber-500 uppercase tracking-widest mb-4 flex items-center gap-2">
                  <Flame className="w-4 h-4" /> STATUS: ACTIVE FORGE
                </p>
                <div className="space-y-3">
                  <div className="h-2 w-full bg-black/10" />
                  <div className="h-2 w-3/4 bg-black/10" />
                  <div className="h-2 w-1/2 bg-amber-500" />
                </div>
                <p className="mt-6 text-[13px] md:text-[14px] font-bold mono-doc text-black">
                  &quot;The market doesn&apos;t care about your feelings. It only cares about the strength of your assumptions.&quot;
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* The Four Rounds */}
      <section className="space-y-16">
        <div className="text-center space-y-4">
          <h2 className="text-[40px] font-black mono-doc uppercase tracking-tight">
            THE FOUR ROUNDS OF TRUTH
          </h2>
          <p className="text-text-subtle font-bold inter-ui uppercase tracking-widest text-[13px]">
            No shortcuts. No exceptions.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <ProcessCard 
            number="01" 
            title="The Brief" 
            desc="Language as a weapon. If you can't explain it simply, you don't understand it. We strip away the jargon until only core value remains."
            icon={Target}
            color="bg-[#FF6B00]"
          />
          <ProcessCard 
            number="02" 
            title="Reality" 
            desc="Market interrogation. We find where the competition is bleeding and you aren't. A deep dive into the brutal landscape of existing solutions."
            icon={Scale}
            color="bg-[#00B341]"
          />
          <ProcessCard 
            number="03" 
            title="Viability" 
            desc="The Economic Engine. How money moves and why it moves toward you. Pricing, acquisition, and the cold math of survival."
            icon={BarChart3}
            color="bg-[#2D5BFF]"
          />
          <ProcessCard 
            number="04" 
            title="Fitness" 
            desc="Founder/Market fit. Why you are the only one who can survive this build. We test your unique insights against the harsh light of reality."
            icon={ShieldCheck}
            color="bg-[#FFD600]"
          />
        </div>
      </section>

      {/* Value Prop / Features */}
      <section className="grid grid-cols-1 lg:grid-cols-3 gap-12">
        <FeatureCard 
          icon={Zap}
          title="AI Interrogation"
          desc="Not a chatbot. A tactical adversary designed to find every weak point in your strategy."
        />
        <FeatureCard 
          icon={Compass}
          title="30/60/90 Roadmap"
          desc="Custom tactical maneuvers generated from your specific answers. Real metrics, no fluff."
        />
        <FeatureCard 
          icon={Flame}
          title="The Arena"
          desc="Publish your validated roadmap. Defend it against other founders. Earn your conviction."
        />
      </section>

      {/* Final CTA */}
      <section className="py-24 bg-black text-white p-12 text-center space-y-12 brutal-shadow">
        <h2 className="text-[32px] md:text-[48px] font-black mono-doc uppercase leading-tight">
          STOP GUESSING. <br />
          START FORGING.
        </h2>
        <div className="space-y-6">
          <Link 
            href="/validate" 
            className="inline-block px-12 py-6 bg-amber-500 text-black text-[20px] font-black inter-ui hover:bg-white transition-all brutal-btn uppercase"
          >
            START VALIDATION →
          </Link>
          <p className="text-white/50 text-[13px] font-bold uppercase tracking-widest inter-ui">
            Takes 15 minutes. Requires 100% focus.
          </p>
        </div>
      </section>
    </div>
  );
}

function ProcessCard({ number, title, desc, icon: Icon, color }: { number: string; title: string; desc: string; icon: any; color: string }) {
  return (
    <div className={clsx(
      "group p-8 border-4 border-black brutal-shadow transition-all hover:translate-x-[-4px] hover:translate-y-[-4px] hover:shadow-[12px_12px_0px_0px_rgba(0,0,0,1)]",
      color
    )}>
      <div className="flex items-start justify-between mb-8">
        <div className="px-3 py-1 bg-black text-white text-[12px] font-black inter-ui tracking-tighter uppercase">
          ROUND {number}
        </div>
        <div className="p-2 bg-white border-2 border-black brutal-shadow-sm group-hover:rotate-12 transition-transform">
          <Icon className="w-5 h-5 text-black" />
        </div>
      </div>
      <div className="space-y-3">
        <h3 className="text-[28px] font-black mono-doc uppercase leading-none tracking-tighter text-black">
          {title}
        </h3>
        <p className="text-[15px] font-bold text-black/80 mono-doc leading-relaxed">
          {desc}
        </p>
      </div>
    </div>
  );
}

function FeatureCard({ icon: Icon, title, desc }: { icon: any; title: string; desc: string }) {
  return (
    <div className="space-y-4">
      <div className="w-12 h-12 bg-black text-white flex items-center justify-center brutal-shadow-sm mb-6">
        <Icon className="w-6 h-6" />
      </div>
      <h3 className="text-[22px] font-black mono-doc uppercase tracking-tight">{title}</h3>
      <p className="text-[15px] text-text-secondary mono-doc leading-relaxed">
        {desc}
      </p>
    </div>
  );
}
