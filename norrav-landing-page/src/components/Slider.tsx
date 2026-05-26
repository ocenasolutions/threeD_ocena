"use client";
import Image from "next/image";
import React, { useRef, useState, useEffect } from "react";

const images = [
  "https://ocenasmartsolutions.s3.us-east-1.amazonaws.com/portfolio/App+cover.jpeg",
  "https://ocenasmartsolutions.s3.us-east-1.amazonaws.com/portfolio/Smart-Tourism-mobile.png",
  "https://ocenasmartsolutions.s3.us-east-1.amazonaws.com/portfolio/Ocena-Exchnage-m.png",
  "https://ocenasmartsolutions.s3.us-east-1.amazonaws.com/portfolio/Niku.png",
  "https://ocenasmartsolutions.s3.us-east-1.amazonaws.com/portfolio/Thaicoi-mobile.png",
  "https://ocenasmartsolutions.s3.us-east-1.amazonaws.com/portfolio/Uniportal-mobile.png",
  "https://ocenasmartsolutions.s3.us-east-1.amazonaws.com/portfolio/OfferLetterGenerator.png",
  "https://ocenasmartsolutions.s3.us-east-1.amazonaws.com/portfolio/DRagonvale-mobile.png",
  "https://ocenasmartsolutions.s3.us-east-1.amazonaws.com/portfolio/Twitterbot-dashboard.png",
  "https://ocenasmartsolutions.s3.us-east-1.amazonaws.com/portfolio/JwellerySales.png",
  "https://ocenasmartsolutions.s3.us-east-1.amazonaws.com/portfolio/OC+wallet-mobileview.png",
  "https://ocenasmartsolutions.s3.us-east-1.amazonaws.com/portfolio/N8N+workflow-CryptoPriceAlert.png",
];

const Slider = () => {
  const scrollRef = useRef<HTMLDivElement>(null);
  const isDragging = useRef(false);
  const startX = useRef(0);
  const scrollLeft = useRef(0);

  const [cursorPos, setCursorPos] = useState({ x: 0, y: 0 });
  const [isHover, setIsHover] = useState(false);
  const [isPressed, setIsPressed] = useState(false);

  // Infinite scroll logic
  useEffect(() => {
    const scrollContainer = scrollRef.current;
    if (!scrollContainer) return;

    const handleScroll = () => {
      if (isDragging.current) return;

      const scrollWidth = scrollContainer.scrollWidth;
      const clientWidth = scrollContainer.clientWidth;
      const scrollPosition = scrollContainer.scrollLeft;

      // Calculate the width of one set of images
      const singleSetWidth = scrollWidth / 3; // We have 3 sets

      // If scrolled past the second set, jump back to the first set
      if (scrollPosition >= singleSetWidth * 2) {
        scrollContainer.scrollLeft = scrollPosition - singleSetWidth;
      }
      // If scrolled before the first set, jump to the second set
      else if (scrollPosition <= 0) {
        scrollContainer.scrollLeft = singleSetWidth;
      }
    };

    scrollContainer.addEventListener("scroll", handleScroll);
    // Start at the middle set for seamless infinite scroll
    scrollContainer.scrollLeft = scrollContainer.scrollWidth / 3;

    return () => {
      scrollContainer.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const onMouseDown = (e: React.MouseEvent) => {
    isDragging.current = true;
    setIsPressed(true);
    startX.current = e.pageX - (scrollRef.current?.offsetLeft || 0);
    scrollLeft.current = scrollRef.current?.scrollLeft || 0;
  };

  const onMouseMove = (e: MouseEvent) => {
    setCursorPos({ x: e.clientX, y: e.clientY });
    if (!isDragging.current || !scrollRef.current) return;
    e.preventDefault();
    const x = e.pageX - scrollRef.current.offsetLeft;
    const walk = (x - startX.current) * 2;
    scrollRef.current.scrollLeft = scrollLeft.current - walk;
  };

  const stopDragging = () => {
    isDragging.current = false;
    setIsPressed(false);
  };

  useEffect(() => {
    window.addEventListener("mousemove", onMouseMove);
    window.addEventListener("mouseup", stopDragging);
    window.addEventListener("mouseleave", stopDragging);
    return () => {
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("mouseup", stopDragging);
      window.removeEventListener("mouseleave", stopDragging);
    };
  }, []);

  return (
    <div className="relative">
      <div
        ref={scrollRef}
        onMouseEnter={() => setIsHover(true)}
        onMouseLeave={() => {
          setIsHover(false);
          setIsPressed(false);
        }}
        onMouseDown={onMouseDown}
        className="flex gap-4 md:gap-6 pl-32 pr-10 mt-16 overflow-x-auto cursor-none select-none hide-scrollbar"
      >
        {/* Render images 3 times for infinite scroll effect */}
        {[...images, ...images, ...images].map((path, idx) => (
          <div
            key={idx}
            className="relative flex-shrink-0 overflow-hidden rounded-lg shadow-lg"
          >
            <Image
              src={path}
              alt={`Portfolio project ${idx + 1}`}
              width={1920}
              height={1080}
              className="h-[350px] md:h-[450px] w-auto object-cover transition-transform duration-300 hover:scale-105"
              draggable={false}
            />
          </div>
        ))}
      </div>

      {/* Custom cursor */}
      {isHover && (
        <Image
          src={isPressed ? "/grab.svg" : "/hand.svg"}
          alt="custom cursor"
          width={40}
          height={40}
          style={{
            position: "fixed",
            left: cursorPos.x,
            top: cursorPos.y,
            width: 40,
            height: 40,
            pointerEvents: "none",
            transform: "translate(-50%, -50%)",
            zIndex: 9999,
          }}
        />
      )}
    </div>
  );
};

export default Slider;
