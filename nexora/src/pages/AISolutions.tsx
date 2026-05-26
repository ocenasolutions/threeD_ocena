import { AnimatedSection } from "../components/animations/AnimatedSection";

export default function AISolutions() {
  return (
    <div className="px-6 md:px-12 max-w-7xl mx-auto w-full pt-32 pb-24">
      <AnimatedSection>
        <div className="text-sm font-medium text-purple-400 mb-6 uppercase tracking-widest">Intelligent Systems</div>
        <h1 className="text-5xl md:text-7xl font-display font-bold leading-tight mb-8 max-w-4xl">
          Ocena <span className="text-gradient">AI Solutions</span>
        </h1>
        <p className="text-xl text-gray-400 max-w-2xl mb-16 font-light">
          We integrate language models, workflow agents, search systems, and AI-assisted operations into modern products so teams can do more with less friction.
        </p>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mt-12">
          {["Custom Agent Workflows", "Knowledge Search Systems", "AI Copilot Interfaces", "Automation Pipelines", "Voice and Vision Integration", "Operational AI Monitoring"].map((item, i) => (
            <div key={i} className="glass-card p-8 rounded-3xl flex flex-col justify-center min-h-[160px]">
              <h3 className="text-xl font-semibold text-white">{item}</h3>
            </div>
          ))}
        </div>
      </AnimatedSection>
    </div>
  );
}
