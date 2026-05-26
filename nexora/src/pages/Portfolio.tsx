import { AnimatedSection } from "../components/animations/AnimatedSection";
import { Link } from "react-router-dom";

export default function Portfolio() {
  return (
    <div className="px-6 md:px-12 max-w-7xl mx-auto w-full pt-32 pb-24">
      <AnimatedSection>
        <h1 className="text-5xl md:text-7xl font-display font-bold leading-tight mb-8">
          Ocena <span className="text-gradient">Portfolio</span>
        </h1>
        <p className="text-xl text-gray-400 max-w-2xl mb-20 font-light">
          A snapshot of AI products, full stack builds, blockchain implementations, and automation-led delivery.
        </p>
      </AnimatedSection>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
        {[
          { name: "Ocena AI Operations Suite", type: "AI Workflow Platform", span: "lg:col-span-2", height: "h-[600px]" },
          { name: "Ocena Commerce Stack", type: "Full Stack Product", span: "lg:col-span-1", height: "h-[450px]" },
          { name: "Ocena Chain Gateway", type: "Blockchain Experience", span: "lg:col-span-1", height: "h-[450px]" },
          { name: "Ocena Cloud Automation Hub", type: "Automation Infrastructure", span: "lg:col-span-2", height: "h-[600px]" },
        ].map((item, i) => (
          <AnimatedSection key={i} delay={i * 0.1} className={item.span}>
            <Link to="/case-studies" className={`block w-full ${item.height} glass-card rounded-[2rem] overflow-hidden group relative p-10 flex flex-col justify-end`}>
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent z-10" />
              <div className="absolute inset-0 bg-white/5 group-hover:bg-white/10 transition-colors z-0" />

              <div className="relative z-20 translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                <div className="text-sm font-medium text-cyan-400 mb-3 tracking-widest uppercase">{item.type}</div>
                <h3 className="text-4xl font-display font-bold text-white">{item.name}</h3>
              </div>
            </Link>
          </AnimatedSection>
        ))}
      </div>
    </div>
  );
}
