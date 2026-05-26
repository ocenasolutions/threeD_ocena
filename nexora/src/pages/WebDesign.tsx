import { AnimatedSection } from "../components/animations/AnimatedSection";

export default function WebDesign() {
  return (
    <div className="px-6 md:px-12 max-w-7xl mx-auto w-full pt-32 pb-24">
      <AnimatedSection>
        <div className="text-sm font-medium text-cyan-400 mb-6 uppercase tracking-widest">Full Stack Delivery</div>
        <h1 className="text-5xl md:text-7xl font-display font-bold leading-tight mb-8">
          <span className="text-gradient">Product Engineering</span> <br /> & Delivery
        </h1>
        <p className="text-xl text-gray-400 max-w-2xl mb-16 font-light">
          Ocena builds fast, scalable web products across frontend, backend, APIs, data, and deployment so ambitious teams can move from concept to production cleanly.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mt-20">
          <div className="glass-panel p-10 rounded-[2rem] border-t border-cyan-500/30">
            <h3 className="text-3xl font-display font-semibold mb-4 text-white">Performance First</h3>
            <p className="text-gray-400 leading-relaxed">
              Production systems need fast interfaces, efficient APIs, and dependable release quality. We optimize the stack so the product stays responsive as usage grows.
            </p>
          </div>
          <div className="glass-panel p-10 rounded-[2rem] border-t border-purple-500/30">
            <h3 className="text-3xl font-display font-semibold mb-4 text-white">Launch-Ready Architecture</h3>
            <p className="text-gray-400 leading-relaxed">
              From database modeling to deployment strategy, Ocena structures products for maintainability, clean iteration, and reliable delivery across environments.
            </p>
          </div>
        </div>
      </AnimatedSection>
    </div>
  );
}
