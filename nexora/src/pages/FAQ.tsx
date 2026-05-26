import { AnimatedSection } from "../components/animations/AnimatedSection";

export default function FAQ() {
  const faqs = [
    { q: "What stack does Ocena use?", a: "We build with modern frontend and backend stacks including React, Next.js or Vite, TypeScript, Node-based APIs, cloud infrastructure, and the right database or integration layer for the product." },
    { q: "Do you handle both design and engineering?", a: "Yes. Ocena covers product interface work, frontend implementation, backend systems, AI workflows, and deployment so execution stays aligned from concept to launch." },
    { q: "How long does a typical project take?", a: "Smaller delivery sprints can land in a few weeks. Larger platforms, AI products, or blockchain-enabled builds usually run as phased engagements based on scope." },
    { q: "Can you work with our existing systems?", a: "Yes. We regularly extend existing products, connect third-party services, integrate internal tools, and layer automation or AI capabilities into current workflows." },
  ];

  return (
    <div className="px-6 md:px-12 max-w-4xl mx-auto w-full pt-32 pb-24">
      <AnimatedSection>
        <h1 className="text-5xl md:text-7xl font-display font-bold leading-tight mb-16">
          Frequently Asked <span className="text-gradient">Questions</span>
        </h1>

        <div className="flex flex-col gap-6">
          {faqs.map((faq, i) => (
            <div key={i} className="glass-panel p-8 rounded-2xl">
              <h3 className="text-xl font-medium text-white mb-4">{faq.q}</h3>
              <p className="text-gray-400 leading-relaxed">{faq.a}</p>
            </div>
          ))}
        </div>
      </AnimatedSection>
    </div>
  );
}
