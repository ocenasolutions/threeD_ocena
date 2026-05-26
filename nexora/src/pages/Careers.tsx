import { AnimatedSection } from "../components/animations/AnimatedSection";

export default function Careers() {
  return (
    <div className="px-6 md:px-12 max-w-4xl mx-auto w-full pt-32 pb-24 min-h-[80vh]">
      <AnimatedSection>
        <h1 className="text-5xl md:text-7xl font-display font-bold leading-tight mb-8">
          Join <span className="text-gradient">OCENA</span>
        </h1>
        <p className="text-xl text-gray-400 mb-16 font-light">We are always interested in strong engineers, builders, and product-minded collaborators.</p>

        <div className="glass-panel p-10 rounded-[2rem] border-t border-purple-500/30 text-center">
          <h3 className="text-2xl font-display font-bold mb-4">No open roles right now.</h3>
          <p className="text-gray-400">We still review strong profiles. Send your portfolio and background to careers@ocenasmartsolutions.com.</p>
        </div>
      </AnimatedSection>
    </div>
  );
}
