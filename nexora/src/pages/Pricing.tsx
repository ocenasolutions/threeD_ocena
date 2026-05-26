import { AnimatedSection } from "../components/animations/AnimatedSection";

export default function Pricing() {
  return (
    <div className="px-6 md:px-12 max-w-7xl mx-auto w-full pt-32 pb-24 text-center">
      <AnimatedSection>
        <h1 className="text-5xl md:text-7xl font-display font-bold leading-tight mb-8">
          Transparent <span className="text-gradient">Partnerships</span>
        </h1>
        <p className="text-xl text-gray-400 max-w-2xl mx-auto mb-20 font-light">
          Ocena works through focused delivery models designed for teams that need expert execution without the overhead of building every capability in-house.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-left">
          {[
            { title: "Sprint", price: "Custom", duration: "2-4 Weeks", desc: "Rapid scoping, prototyping, automation setup, or focused implementation sprints.", features: ["Technical Discovery", "Delivery Roadmap", "Core Build Sprint", "Launch Recommendations"] },
            { title: "Platform", price: "Custom", duration: "8-12 Weeks", desc: "End-to-end delivery for full stack products, AI systems, and blockchain-enabled builds.", features: ["Architecture Planning", "Frontend and Backend Delivery", "AI or Integration Layer", "Cloud Setup", "Production Readiness"], popular: true },
            { title: "Retainer", price: "Custom", duration: "Monthly", desc: "Ongoing product engineering, automation support, and feature delivery.", features: ["Dedicated Delivery Support", "Priority Iteration", "System Enhancements", "Continuous Shipping"] },
          ].map((tier, i) => (
            <div key={i} className={`glass-card p-10 rounded-[2rem] relative ${tier.popular ? "border-purple-500/50" : ""}`}>
              {tier.popular && <div className="absolute top-0 right-10 -translate-y-1/2 bg-gradient-to-r from-purple-500 to-cyan-400 text-white text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider">Most Requested</div>}
              <h3 className="text-2xl font-display font-bold mb-2">{tier.title}</h3>
              <div className="text-4xl font-light mb-2">{tier.price}</div>
              <div className="text-sm text-gray-500 mb-6">{tier.duration}</div>
              <p className="text-gray-400 text-sm mb-8 h-16">{tier.desc}</p>
              <ul className="flex flex-col gap-4 mb-10">
                {tier.features.map((f, j) => (
                  <li key={j} className="flex items-center gap-3 text-sm text-gray-300">
                    <div className="w-1.5 h-1.5 rounded-full bg-cyan-400" />
                    {f}
                  </li>
                ))}
              </ul>
              <button className="w-full py-3 rounded-full bg-white/10 hover:bg-white/20 transition-colors text-sm font-medium">Discuss Scope</button>
            </div>
          ))}
        </div>
      </AnimatedSection>
    </div>
  );
}
