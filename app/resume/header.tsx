import { TypewriterTitle } from "@/components/typewriter-title";
import SocialLinks from "./socialLinks";

export function Header() {
  return (
    <div>
      <div className="flex items-start justify-between">
        <div>
          <h1 className="font-serif text-4xl tracking-tight sm:text-5xl">
            <TypewriterTitle text="Alfredo R. Pabon" />
          </h1>
          <h2 className="mt-3 text-lg font-medium tracking-tight textBlue sm:text-xl opacity-80">
            SOFTWARE ENGINEER <br className="hidden sm:inline" />{" "}
            <span className="text-sm font-bold">
              REACT, TYPESCRIPT, WORDPRESS, & NEXT.JS
            </span>
          </h2>
        </div>
      </div>
      <SocialLinks />
      <br />
      <div className="space-y-4 text-base text-foreground md:leading-8 pr-4">
        <p>
          Front-End Software Engineer with seven years of experience building
          accessible web applications and reusable components with React,
          TypeScript, and Next.js.
        </p>
        <p className="hidden md:block">
          I specialize in reusable component architecture, accessibility-first
          development (WCAG 2.1 / Section 508), and modern UI systems powered by
          TypeScript, Tailwind CSS, GraphQL, and REST APIs. I've worked across
          regulated, large-scale organizations including Trane Technologies,
          MIT, and Merrill Lynch, delivering maintainable solutions that scale
          across teams and products.
        </p>
      </div>
    </div>
  );
}
