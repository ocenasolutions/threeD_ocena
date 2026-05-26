export const generatePageTemplate = (title: string, subtitle: string, content: string = "") => {
  return `import { AnimatedSection } from "../components/animations/AnimatedSection";

export default function Page() {
  return (
    <div className="px-6 md:px-12 max-w-4xl mx-auto w-full pt-32 pb-24 min-h-[80vh]">
      <AnimatedSection>
        <h1 className="text-5xl md:text-7xl font-display font-bold leading-tight mb-8">
          ${title}
        </h1>
        <p className="text-xl text-gray-400 mb-16 font-light">
          ${subtitle}
        </p>
        
        <div className="prose prose-invert prose-lg max-w-none text-gray-300">
          ${content || `<p>This page is currently being structured. Ocena builds robust AI, full stack, blockchain, cloud, and automation systems.</p>`}
        </div>
      </AnimatedSection>
    </div>
  );
}`;
};
