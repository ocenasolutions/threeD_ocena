"use client";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";
import Image from "next/image";

import React, { useEffect, useRef } from "react";

const testimonials = [
  {
    company: "/company/ibm.svg",
    quote:
      "Ocena Smart Solutions delivered exceptional blockchain integration for our enterprise systems. Their technical expertise and professional approach made the complex implementation seamless. They truly understand how to bridge cutting-edge technology with business needs.",
    name: "Rajesh Kumar",
    role: "CTO, Tech Innovations Ltd",
  },
  {
    company: "/company/delta.svg",
    quote:
      "Working with Ocena was a game-changer for our digital transformation. Their full-stack development team built a robust, scalable platform that exceeded our expectations. The AI integration they provided has significantly improved our operational efficiency.",
    name: "Sarah Chen",
    role: "VP of Digital Strategy, Global Enterprises",
  },
  {
    company: "/company/unileaver.svg",
    quote:
      "Ocena's expertise in AI and blockchain is unmatched. They delivered a sophisticated solution that positioned us ahead of our competition. Their team is responsive, knowledgeable, and truly committed to delivering excellence. Highly recommended for any enterprise-level project.",
    name: "Michael Anderson",
    role: "Head of Innovation, Future Systems Inc",
  },
];

const Testimonials = () => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const sliderRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!containerRef.current || !sliderRef.current) return;
    gsap.registerPlugin(ScrollTrigger);

    // Animate heading
    gsap.from(".Testimonials span", {
      y: "100%",
      duration: 0.6,
      stagger: 0.05,
      scrollTrigger: {
        trigger: containerRef.current,
        start: "top 90%",
      },
    });

    // Horizontal scroll
    const slider = sliderRef.current;
    const sections = slider.querySelectorAll(
      ".testimonial"
    ) as NodeListOf<HTMLElement>;

    let totalWidth = 0;
    sections.forEach((section) => {
      totalWidth += section.offsetWidth;
    });
    totalWidth -= containerRef.current.offsetWidth;

    gsap.to(slider, {
      x: -totalWidth,
      ease: "none",
      scrollTrigger: {
        trigger: containerRef.current,
        pin: true,
        scrub: 1,
        end: () => "+=" + totalWidth,
        invalidateOnRefresh: true,
      },
    });

    ScrollTrigger.refresh();
  }, []);

  return (
    <div ref={containerRef} className="relative p-6">
      {/* heading */}
      <div className=" flex flex-col md:flex-row gap-5 md:gap-20 mb-10 p-2">
        <h2 className="text-3xl max-w-[950px] overflow-hidden Testimonials">
          <span className="block">Testimonials</span>
        </h2>
        <p className="max-w-[280px] md:max-w-sm text-sm leading-[1] text-gray-600">
          {"Our clients' success is our success. These testimonials reflect the trust and partnerships we've built through delivering innovative, reliable technology solutions."
            .split(" ")
            .map((word, idx) => (
              <span key={idx} className="inline-block overflow-hidden mr-1">
                <span className="block">{word}</span>
              </span>
            ))}
        </p>
      </div>

      {/* horizontal track */}
      <div className="overflow-hidden">
        <div ref={sliderRef} className="flex h-[80vh]">
          {testimonials.map((review, idx) => (
            <div
              key={idx}
              className="testimonial shrink-0 w-screen md:w-[60vw] flex flex-col justify-center p-2 md:p-8"
            >
              <Image
                src={review.company}
                alt=""
                width={64}
                height={64}
                className="size-16 mb-6"
              />
              <p className="text-lg sm:text-xl md:text-3xl font-medium leading-snug mb-6  pr-4 sm:pr-16">
                “{review.quote}”
              </p>
              <div className="text-lg">
                <h2 className="font-semibold">{review.name}</h2>
                <h4 className="text-gray-500">{review.role}</h4>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Testimonials;
