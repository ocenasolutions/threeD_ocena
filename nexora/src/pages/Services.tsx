import { AnimatedSection } from "../components/animations/AnimatedSection";
import { Link } from "react-router-dom";
import { Cpu, Box, Layout, Shield, Smartphone, Zap } from "lucide-react";

export default function Services() {
  const services = [
    { title: "AI Implementation", icon: Box, desc: "LLM features, copilots, knowledge workflows, and AI-assisted operations tailored to the product." },
    { title: "Blockchain Products", icon: Cpu, desc: "Wallet-connected apps, token utilities, and blockchain-backed product experiences." },
    { title: "Full Stack Engineering", icon: Layout, desc: "React, Node, APIs, databases, dashboards, and production-grade delivery." },
    { title: "Automation Systems", icon: Zap, desc: "Workflow automation, integrations, and process optimization across teams and tools." },
    { title: "Cloud Architecture", icon: Smartphone, desc: "Deployment pipelines, scalable infrastructure, and resilient environments for growth." },
    { title: "Platform Security", icon: Shield, desc: "Authentication, access control, monitoring, and secure data handling for modern products." },
  ];

  return (
    <div className="px-6 md:px-12 max-w-7xl mx-auto w-full pt-32 pb-24">
      <AnimatedSection>
        <h1 className="text-5xl md:text-7xl font-display font-bold leading-tight mb-8 max-w-4xl">
          The Ocena stack for <span className="text-gradient">modern product teams.</span>
        </h1>
        <p className="text-xl text-gray-400 max-w-2xl mb-20 font-light">
          We design and deliver the systems behind serious products, from AI workflows and full stack apps to blockchain features and cloud operations.
        </p>
      </AnimatedSection>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {services.map((service, i) => {
          const Icon = service.icon;
          return (
            <AnimatedSection key={i} delay={i * 0.1}>
              <div className="glass-card p-10 py-12 rounded-[2rem] h-full flex flex-col items-start gap-6 border-t border-white/10">
                <div className="w-16 h-16 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-white">
                  <Icon size={28} />
                </div>
                <h3 className="text-3xl font-display font-semibold tracking-tight">{service.title}</h3>
                <p className="text-gray-400 leading-relaxed text-lg">{service.desc}</p>
              </div>
            </AnimatedSection>
          );
        })}
      </div>

      <AnimatedSection delay={0.6} className="mt-32 text-center glass-panel p-16 rounded-[3rem]">
        <h2 className="text-4xl font-display font-bold mb-6">Need a custom delivery plan?</h2>
        <p className="text-gray-400 mb-8 max-w-2xl mx-auto">Ocena can map the right architecture, implementation phases, and automation strategy for your next build.</p>
        <Link to="/contact" className="inline-flex px-8 py-4 bg-white text-black rounded-full font-medium hover:scale-105 transition-transform">
          Talk to Ocena
        </Link>
      </AnimatedSection>
    </div>
  );
}
