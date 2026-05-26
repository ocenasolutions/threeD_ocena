import { ArrowRight, Sparkles, Box, Cpu, ChevronRight } from "lucide-react";
import { Link } from "react-router-dom";
import { AnimatedSection } from "../components/animations/AnimatedSection";
import { motion } from "framer-motion";

export default function Home() {
  return (
    <div className="flex flex-col gap-32 pb-24">
      <section className="min-h-[90vh] flex items-center pt-20 px-6 md:px-12 max-w-7xl mx-auto w-full">
        <div className="flex flex-col items-start gap-8 max-w-3xl">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            className="glass-panel px-4 py-2 rounded-full flex items-center gap-2 text-sm text-purple-300 font-medium"
          >
            <Sparkles size={16} />
            <span>Ocena Smart Solutions</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="text-6xl md:text-8xl font-display font-bold leading-[1.1] tracking-tight"
          >
            Building <br />
            <span className="text-gradient">Intelligence</span> <br />
            Into Every Experience.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.4 }}
            className="text-lg md:text-xl text-gray-400 max-w-xl font-light leading-relaxed"
          >
            Your elite tech partner for AI, full stack, blockchain, cloud, and automation. Ocena delivers premium digital products built for launch, scale, and operational speed.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.6 }}
            className="flex flex-col sm:flex-row gap-4 mt-4"
          >
            <Link to="/contact" className="group px-8 py-4 bg-white text-black rounded-full font-medium hover:scale-105 transition-all flex items-center justify-center gap-2">
              Start Your Project
              <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link to="/portfolio" className="group px-8 py-4 glass-panel rounded-full font-medium hover:bg-white/10 transition-all flex items-center justify-center gap-2">
              View Portfolio
            </Link>
          </motion.div>
        </div>
      </section>

      <section className="px-6 md:px-12 max-w-7xl mx-auto w-full pt-20">
        <AnimatedSection>
          <h2 className="text-4xl md:text-5xl font-display font-bold mb-12">What Ocena Builds</h2>
        </AnimatedSection>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[
            { title: "AI Systems", icon: <Cpu className="text-purple-400" size={32} />, desc: "Copilots, workflow intelligence, and custom AI features that improve response speed and operational quality.", link: "/ai-solutions" },
            { title: "Full Stack Products", icon: <Box className="text-cyan-400" size={32} />, desc: "Scalable web platforms, internal tools, and customer-facing products engineered for launch and growth.", link: "/3d-web-design" },
            { title: "Automation & Delivery", icon: <Sparkles className="text-blue-400" size={32} />, desc: "Clean implementation across cloud, integrations, and process automation to remove repetitive work.", link: "/services" },
          ].map((service, i) => (
            <AnimatedSection key={i} delay={i * 0.1}>
              <Link to={service.link} className="block glass-card p-8 rounded-3xl h-full group">
                <div className="mb-6 p-4 rounded-2xl bg-white/5 inline-block group-hover:bg-white/10 transition-colors">
                  {service.icon}
                </div>
                <h3 className="text-2xl font-semibold mb-4 tracking-tight">{service.title}</h3>
                <p className="text-gray-400 leading-relaxed mb-6">{service.desc}</p>
                <div className="flex items-center text-sm font-medium text-white/50 group-hover:text-white transition-colors uppercase tracking-wider">
                  Explore <ChevronRight size={16} className="ml-1 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all" />
                </div>
              </Link>
            </AnimatedSection>
          ))}
        </div>
      </section>

      <section className="px-6 md:px-12 max-w-7xl mx-auto w-full my-20">
        <AnimatedSection>
          <div className="glass-panel rounded-[3rem] p-12 md:p-20 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-purple-500/20 to-transparent blur-3xl" />
            <div className="max-w-2xl relative z-10">
              <h2 className="text-4xl md:text-5xl font-display font-bold mb-6">Built for businesses that want intelligence inside every workflow.</h2>
              <p className="text-xl text-gray-300 mb-10 max-w-xl">
                Ocena combines strong engineering with modern AI delivery so teams can move faster, automate more, and ship products with confidence.
              </p>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-8 border-t border-white/10 pt-10">
                <div>
                  <div className="text-4xl font-light mb-2 text-gradient">200+</div>
                  <div className="text-sm text-gray-500 uppercase tracking-widest">Delivery Sprints</div>
                </div>
                <div>
                  <div className="text-4xl font-light mb-2 text-gradient">5</div>
                  <div className="text-sm text-gray-500 uppercase tracking-widest">Core Practice Areas</div>
                </div>
              </div>
            </div>
          </div>
        </AnimatedSection>
      </section>

      <section className="px-6 md:px-12 max-w-4xl mx-auto w-full text-center py-20">
        <AnimatedSection>
          <h2 className="text-5xl md:text-7xl font-display font-bold mb-8">Ready to build with Ocena?</h2>
          <Link to="/contact" className="inline-flex items-center gap-2 px-10 py-5 bg-white text-black rounded-full font-semibold text-lg hover:scale-105 hover:bg-gray-100 transition-all">
            Start Your Project <ArrowRight size={20} />
          </Link>
        </AnimatedSection>
      </section>
    </div>
  );
}
