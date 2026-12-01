"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import Typewriter from "@/components/typewriter";
import { useEffect, useState } from "react";

export default function HeroVideo() {
  const [isMobile, setIsMobile] = useState(true);

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768); // md breakpoint is 768px
    };

    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  return (
    <section className="relative flex min-h-screen items-center justify-center overflow-hidden bg-background">
      {/* Background */}
      <div className="absolute inset-0 z-0">
        {/* Video for desktop - only render on md screens and above */}
        {!isMobile && (
          <video
            src="https://www.alfredorafael.com/wp-content/uploads/2023/12/hero-clip.mp4"
            poster="https://www.alfredorafael.com/wp-content/uploads/2020/08/P1000149-scaled.jpg"
            className="h-full w-full object-cover will-change-transform"
            autoPlay
            loop
            muted
          />
        )}
        {/* Video for mobile - only render on mobile */}
        {isMobile && (
          <video
            src="https://www.alfredorafael.com/wp-content/uploads/2026/03/Hero-Clip-Mobile.mov"
            poster="https://www.alfredorafael.com/wp-content/uploads/2020/08/P1000149-scaled.jpg"
            className="h-full w-full object-cover will-change-transform"
            autoPlay
            loop
            muted
            playsInline
            webkit-playsinline="true"
          />
        )}
      </div>

      <div className="hero-gradient" />

      {/* Content */}
      <div className="relative z-10 mx-auto max-w-7xl px-6 pt-24 pb-36 text-center sm:px-8 lg:px-12 lg:pb-45">
        <h1
          className="text-balance font-medium text-3xl tracking-tight text-white sm:text-4xl md:text-5xl lg:text-7xl mt-1"
          style={{
            textShadow: "2px 2px 4px rgba(0, 0, 0, 1)",
            fontFamily: "'Courier New', monospace",
            // fontWeight: "530",
          }}
        >
          <Typewriter text={"Front-End Developer"} delay={160} />
        </h1>

        <p className="mx-auto mt-5 max-w-xl text-pretty text-base leading-relaxed tracking-wide text-white/90 [text-shadow:0_1px_4px_rgba(0,0,0,0.9)] sm:text-lg">
          I build and improve websites + develop product team's UI.
        </p>

        <div className="mx-auto mt-7 flex max-w-xs flex-col justify-center gap-3 sm:max-w-none sm:flex-row">
          <Button
            asChild
            size="lg"
            className="bg-white/70 text-[#040182] hover:bg-white/90"
          >
            <Link href="/website-help">For Website Help</Link>
          </Button>
          <Button
            asChild
            size="lg"
            variant="outline"
            className="border-white/50 bg-[#040182]/50 text-white hover:bg-[#040182]/75 hover:text-white"
          >
            <Link href="/engineering">For Hiring Managers</Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
