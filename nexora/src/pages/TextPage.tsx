import { AnimatedSection } from "../components/animations/AnimatedSection";

export default function TextPage({ title, subtitle }: { title: string, subtitle: string }) {
  return (
    <div className="px-6 md:px-12 max-w-4xl mx-auto w-full pt-32 pb-24 min-h-[80vh]">
      <AnimatedSection>
        <h1 className="text-4xl md:text-6xl font-display font-bold leading-tight mb-8">
          {title}
        </h1>
        <p className="text-xl text-gray-400 mb-16 font-light">{subtitle}</p>

        <div className="prose prose-invert prose-lg max-w-none text-gray-300">
          <p>This document outlines Ocena Smart Solutions operational standards, delivery commitments, and core governance practices across product, data, and infrastructure work.</p>
          <p className="mt-8">Please contact legal@ocenasmartsolutions.com for complete organizational documentation.</p>
        </div>
      </AnimatedSection>
    </div>
  );
}
