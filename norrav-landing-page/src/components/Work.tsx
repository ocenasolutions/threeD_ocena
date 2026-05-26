"use client";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";
import Image from "next/image";

import { useEffect, useRef } from "react";

const services: Service[] = [
  {
    id: 1,
    title: "Full Stack Development",
    description:
      "End-to-end web and app engineering, built for performance and growth.",
    media: {
      type: "image",
      url: "https://ocenasmartsolutions.s3.us-east-1.amazonaws.com/Fullstack.png",
    },
    services: [
      ["React", "Node.js", "Next.js", "Express"],
      ["MongoDB", "PostgreSQL", "REST APIs", "GraphQL"],
      ["AWS", "Docker", "CI/CD", "Microservices"],
    ],
  },
  {
    id: 2,
    title: "UI/UX Design",
    description:
      "Creating intuitive, engaging, and accessible experiences that drive user satisfaction.",
    media: {
      type: "image",
      url: "https://ocenasmartsolutions.s3.us-east-1.amazonaws.com/UI%3AUX.png",
    },
    services: [
      ["User Research", "Wireframing", "Prototyping", "User Testing"],
      ["Interface Design", "Design Systems", "Responsive Design", "Accessibility"],
    ],
  },
  {
    id: 3,
    title: "AI Agents",
    description:
      "Implementing intelligent, autonomous agents for automation and predictive analysis.",
    media: {
      type: "image",
      url: "https://ocenasmartsolutions.s3.us-east-1.amazonaws.com/AIagents.png",
    },
    services: [
      ["Machine Learning", "Natural Language Processing", "Computer Vision"],
      ["Predictive Analytics", "Automation", "AI Integration"],
    ],
  },
  {
    id: 4,
    title: "Blockchain Development",
    description:
      "Designing and securing decentralized applications (dApps) and complex smart contracts.",
    media: {
      type: "image",
      url: "https://ocenasmartsolutions.s3.us-east-1.amazonaws.com/Blockhain.png",
    },
    services: [
      ["Smart Contracts", "Solidity", "Web3.js", "Ethereum"],
      ["DeFi", "NFTs", "Token Development", "dApp Development"],
    ],
  },
  {
    id: 5,
    title: "Metaverse Development",
    description:
      "Architecting immersive 3D environments, digital assets, and virtual interactions.",
    media: {
      type: "image",
      url: "https://ocenasmartsolutions.s3.us-east-1.amazonaws.com/Metaverse.png",
    },
    services: [
      ["3D Modeling", "Unity", "Unreal Engine", "Virtual Worlds"],
      ["AR/VR", "Digital Assets", "Spatial Computing"],
    ],
  },
  {
    id: 6,
    title: "Game Development",
    description:
      "Crafting engaging, high-performance games for web, mobile, and emerging platforms.",
    media: {
      type: "image",
      url: "https://ocenasmartsolutions.s3.us-east-1.amazonaws.com/Game+dev.png",
    },
    services: [
      ["Unity", "Unreal Engine", "Game Design", "2D/3D Graphics"],
      ["Mobile Games", "Web Games", "Multiplayer", "Game Mechanics"],
    ],
  },
];


const Work = () => {
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!containerRef.current) return;
    gsap.registerPlugin(ScrollTrigger);

    gsap.from(".title span", {
      y: "100%",
      duration: 0.6,
      scrollTrigger: {
        trigger: containerRef.current,
        start: "top 80%",
        end: "bottom 20%",
        toggleActions: "play reverse play reverse",
      },
    });
  }, []);

  return (
    <div ref={containerRef} className="relative z-[400] h-fit p-4">
      {/* heading */}
      <h2 className="text-3xl max-w-[950px] overflow-hidden title">
        <span className="block">Our Expertise</span>
      </h2>

      {/* card-container */}
      <div className="min-h-screen ">
        {services.map((service) => (
          <Card key={service.id} {...service} />
        ))}
      </div>
    </div>
  );
};

export default Work;

type Service = {
  id: number;
  title: string;
  description: string;
  media: {
    type: "image" | "video";
    url: string;
  };
  services: string[][];
};

const Card: React.FC<Service> = ({
  id,
  title,
  description,
  media,
  services,
}) => {
  return (
    <div className="sticky top-0 left-0 bg-background  h-screen flex flex-col lg:flex-row justify-between my-5 p-2 md:p-4 overflow-hidden">
      {/* Left Side */}
      <div className="flex-[0.3] md:flex-[0.4] flex flex-row justify-between items-start p-2">
        <h2 className="text-7xl md:text-9xl font-medium">{id}</h2>
        <h4 className="text-xl">{title}</h4>
      </div>

      {/* Right Side */}
      <div className="flex-[0.7] md:flex-[0.4] flex flex-col justify-between items-start gap-7 md:gap-3 mt-6 md:mt-0">
        {/* Description */}
        <p className="text-2xl sm:text-3xl">{description}</p>

        {/* Image or Video */}
        {media.type === "image" ? (
          <Image
            src={media.url}
            alt={title}
            width={300}
            height={200}
            className="h-[200px] w-[300px] object-cover"
          />
        ) : (
          <iframe
            src={`${
              media.url
            }?autoplay=1&mute=1&controls=0&loop=1&playlist=${media.url
              .split("/")
              .pop()}`}
            title={title}
            className="h-[200px] w-[300px] object-cover mt-5"
            frameBorder="0"
            allow="autoplay; encrypted-media; picture-in-picture"
            allowFullScreen
          />
        )}

        {/* Services in chunks of 4 */}
        <div className="flex justify-start flex-wrap gap-8  mt-8 md:mt-5">
          {services.map((group, i) => (
            <ul key={i} className="text-light">
              {group.map((item, j) => (
                <li key={j}>{item}</li>
              ))}
            </ul>
          ))}
        </div>
      </div>
    </div>
  );
};
