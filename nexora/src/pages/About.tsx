import { AnimatedSection } from "../components/animations/AnimatedSection";
import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

export default function About() {
  return (
    <div className="px-6 md:px-12 max-w-7xl mx-auto w-full pt-32 pb-24 flex flex-col gap-32">
      <section className="max-w-4xl">
        <AnimatedSection>
          <div className="text-sm font-medium text-purple-400 mb-6 uppercase tracking-widest">About Ocena</div>
          <h1 className="text-5xl md:text-7xl font-display font-bold leading-tight mb-8">
            We build the <span className="text-gradient">technology behind growth.</span>
          </h1>
          <p className="text-xl md:text-2xl text-gray-400 leading-relaxed font-light">
            Ocena Smart Solutions partners with businesses that want practical innovation across AI, full stack platforms, blockchain, cloud, and automation.
          </p>
        </AnimatedSection>
      </section>

      <section className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-24 items-center">
        <AnimatedSection delay={0.2} className="relative aspect-square md:aspect-auto md:h-[600px] rounded-[2rem] overflow-hidden glass-panel flex items-center justify-center">
          <div className="absolute inset-0 bg-gradient-to-tr from-cyan-500/10 to-purple-500/10" />
          <p className="text-white/30 font-display text-2xl">[ Ocena Delivery System ]</p>
        </AnimatedSection>

        <div className="flex flex-col gap-8">
          <AnimatedSection delay={0.3}>
            <h2 className="text-3xl font-display font-semibold mb-4">How We Work</h2>
            <p className="text-gray-400 leading-relaxed">
              Every engagement starts with product goals, workflow bottlenecks, and the systems needed to move faster. From there, we design the architecture, ship the product, and automate the operational drag around it.
            </p>
          </AnimatedSection>

          <AnimatedSection delay={0.4}>
            <h2 className="text-3xl font-display font-semibold mb-4">What Makes Ocena Different</h2>
            <p className="text-gray-400 leading-relaxed">
              Ocena combines premium UI execution with serious engineering depth, so the same team can shape the interface, build the backend, integrate AI, and deliver infrastructure that holds up in production.
            </p>
          </AnimatedSection>

          <AnimatedSection delay={0.5}>
            <Link to="/contact" className="inline-flex items-center gap-2 mt-4 text-white hover:text-cyan-400 transition-colors font-medium border-b border-white/20 hover:border-cyan-400 pb-1 w-fit">
              Start a conversation <ArrowRight size={16} />
            </Link>
          </AnimatedSection>
        </div>
      </section>
    </div>
  );
}
