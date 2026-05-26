import { AnimatedSection } from "../components/animations/AnimatedSection";

export default function Contact() {
  return (
    <div className="px-6 md:px-12 max-w-7xl mx-auto w-full pt-32 pb-24 columns-1 lg:grid lg:grid-cols-2 gap-20">
      <div>
        <AnimatedSection>
          <div className="text-sm font-medium text-purple-400 mb-6 uppercase tracking-widest">Connect</div>
          <h1 className="text-5xl md:text-7xl font-display font-bold leading-tight mb-8">
            Let&apos;s build <br /><span className="text-gradient">what matters next.</span>
          </h1>
          <p className="text-xl text-gray-400 font-light mb-12">
            Whether you need AI implementation, a full stack product, blockchain capability, cloud support, or automation, Ocena is ready to build with you.
          </p>

          <div className="flex flex-col gap-8 mb-12 lg:mb-0">
            <div>
              <div className="text-sm text-gray-500 uppercase tracking-widest mb-2">Email</div>
              <a href="mailto:contact@ocenasmartsolutions.com" className="text-2xl font-display text-white hover:text-cyan-400 transition-colors">contact@ocenasmartsolutions.com</a>
            </div>
            <div>
              <div className="text-sm text-gray-500 uppercase tracking-widest mb-2">Location</div>
              <p className="text-2xl font-display text-white">India<br />Global Delivery</p>
            </div>
          </div>
        </AnimatedSection>
      </div>

      <AnimatedSection delay={0.2}>
        <form className="glass-panel p-8 md:p-12 rounded-[2rem] flex flex-col gap-6" onSubmit={(e) => e.preventDefault()}>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="flex flex-col gap-2">
              <label className="text-sm text-gray-400 ml-2">First Name</label>
              <input type="text" className="bg-white/5 border border-white/10 rounded-xl px-5 py-4 focus:outline-none focus:border-purple-500 transition-colors text-white" placeholder="John" />
            </div>
            <div className="flex flex-col gap-2">
              <label className="text-sm text-gray-400 ml-2">Last Name</label>
              <input type="text" className="bg-white/5 border border-white/10 rounded-xl px-5 py-4 focus:outline-none focus:border-purple-500 transition-colors text-white" placeholder="Doe" />
            </div>
          </div>

          <div className="flex flex-col gap-2">
            <label className="text-sm text-gray-400 ml-2">Email Address</label>
            <input type="email" className="bg-white/5 border border-white/10 rounded-xl px-5 py-4 focus:outline-none focus:border-purple-500 transition-colors text-white" placeholder="john@company.com" />
          </div>

          <div className="flex flex-col gap-2">
            <label className="text-sm text-gray-400 ml-2">Project Details</label>
            <textarea rows={4} className="bg-white/5 border border-white/10 rounded-xl px-5 py-4 focus:outline-none focus:border-purple-500 transition-colors text-white resize-none" placeholder="Tell us about the product, systems, or automation you want Ocena to build..." />
          </div>

          <button className="w-full py-4 mt-4 bg-gradient-to-r from-purple-600 to-cyan-500 rounded-xl font-medium text-white hover:opacity-90 transition-opacity flex items-center justify-center gap-2">
            Start Your Project
          </button>
        </form>
      </AnimatedSection>
    </div>
  );
}
