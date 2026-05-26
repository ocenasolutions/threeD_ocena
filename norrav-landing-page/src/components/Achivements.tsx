"use client"
import React, { useEffect, useRef } from "react";
import { gsap } from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";

const techStack = [
  { name: "React", icon: "⚛️" },
  { name: "Node.js", icon: "🟢" },
  { name: "Python", icon: "🐍" },
  { name: "Solidity", icon: "⛓️" },
  { name: "AWS", icon: "☁️" },
  { name: "Docker", icon: "🐳" },
  { name: "MongoDB", icon: "🍃" },
  { name: "Next.js", icon: "▲" },
];

const metrics = [
  { number: 50, suffix: "+", label: "Projects Delivered", duration: 2 },
  { number: 100, suffix: "%", label: "Client Satisfaction", duration: 1.5 },
  { number: 40, suffix: "%", label: "Avg. Performance Boost", duration: 2 },
];

const Achievements: React.FC = () => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const metricRefs = useRef<(HTMLHeadingElement | null)[]>([]);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    if (!containerRef.current) return;

    const ctx = gsap.context(() => {
      // Animate heading + paragraph text
      gsap.from(".achievements-text", {
        y: "100%",
        opacity: 0,
        duration: 0.6,
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top 50%",
          toggleActions: "play reverse play reverse",
        },
      });

      // Animate tech stack icons
      gsap.from(".tech-icon", {
        opacity: 0,
        scale: 0.6,
        stagger: 0.1,
        duration: 0.8,
        ease: "back.out(1.7)",
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top 60%",
          toggleActions: "play reverse play reverse",
        },
      });

      // Animate metrics with counters
      metrics.forEach((metric, index) => {
        const element = metricRefs.current[index];
        if (!element) return;

        const obj = { val: 0 };
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: element,
            start: "top 80%",
            toggleActions: "play reverse play reverse",
          },
        });

        tl.from(element, {
          opacity: 0,
          y: 50,
          duration: 0.8,
          ease: "power3.out",
        }).to(obj, {
          val: metric.number,
          duration: metric.duration,
          ease: "power1.out",
          onUpdate: () => {
            if (element) {
              element.innerText = Math.floor(obj.val) + metric.suffix;
            }
          },
        });
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <div
      ref={containerRef}
      className="min-h-fit lg:min-h-screen p-4 lg:p-10 overflow-hidden"
    >
      <div className="flex flex-col md:flex-row md:justify-between">
        <div className="flex-1">
          <h2 className="text-3xl overflow-hidden">
            <span className="block achievements-text">Tech Stack & Expertise</span>
          </h2>
        </div>
        <div className="flex-1 flex flex-col mt-5">
          <div className="text-sm overflow-hidden">
            {`We leverage cutting-edge technologies to build scalable, secure, and high-performance solutions. Our expertise spans Full Stack Development, AI Integration, Blockchain, Cloud Infrastructure, and modern DevOps practices.`
              .split(" ")
              .map((ch, idx) => (
                <p
                  key={idx}
                  className="inline-block mr-2 overflow-hidden leading-[0.9]"
                >
                  <span className="block achievements-text">{ch}</span>
                </p>
              ))}
          </div>

          <div className="grid grid-cols-4 mt-10 gap-3 md:gap-6">
            {techStack.map((tech, idx) => (
              <div
                key={idx}
                className="tech-icon flex flex-col items-center justify-center p-4 bg-gray-900/50 rounded-lg hover:bg-gray-800/70 transition-all duration-300 border border-gray-800"
              >
                <span className="text-3xl md:text-4xl mb-2">{tech.icon}</span>
                <span className="text-xs text-gray-400">{tech.name}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12 md:mt-20">
        {metrics.map((metric, idx) => (
          <div key={idx} className="flex flex-col overflow-hidden">
            <h2
              ref={(el) => {
                metricRefs.current[idx] = el;
              }}
              className="text-6xl md:text-7xl font-bold tracking-tight text-primary mb-3"
            >
              0{metric.suffix}
            </h2>
            <p className="text-sm text-gray-400 achievements-text">
              {metric.label}
            </p>
          </div>
        ))}
      </div>

      <div className="mt-12 md:mt-16 overflow-hidden">
        <h4 className="text-sm max-w-2xl overflow-hidden">
          <span className="achievements-text">
            {`Our results speak for themselves. We've helped businesses scale 10x faster, reduce costs by 40%, and achieve 100% client satisfaction. Every line of code we write is optimized for performance, security, and scalability.`
              .split(" ")
              .map((ch, idx) => (
                <p
                  key={idx}
                  className="inline-block mr-2 overflow-hidden leading-[0.9]"
                >
                  <span className="block achievements-text">{ch}</span>
                </p>
              ))}
          </span>
        </h4>
      </div>
    </div>
  );
};

export default Achievements;
