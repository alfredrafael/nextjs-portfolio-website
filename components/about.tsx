import { Section, Container, Prose } from "@/components/craft";
import Image from "next/image";

export default function About() {
  return (
    <Container className="mt-0 mb-4">
      <Prose className="pb-8 text-center">
        <h2>About Me</h2>
      </Prose>

      <Prose>
        <section className="about-section">
          <Image
            src="https://www.alfredorafael.com/wp-content/uploads/2023/12/Alfredo-picture.png"
            alt="Alfredo R. Pabon - Web Developer"
            width={200}
            height={200}
            className="circle-image w-38! h-38! sm:w-40! sm:h-40! md:w-48! md:h-48! lg:w-52! lg:h-52!"
          />
          <p>
            Front-End Software Engineer with experience building scalable
            frontend systems and reusable component architecture. I build
            accessible interfaces with React, Next.js, and TypeScript for
            headless CMS and API-driven applications. I also use automated tests
            to catch regressions in shared components and customer workflows.
          </p>
          <p className="hidden md:block">
            At Trane Technologies, MIT, and Merrill Lynch, I worked with
            designers, engineers, and content teams to turn complex
            requirements into reliable web experiences. I’ve also built
            WordPress publishing tools that help editors manage content
            independently.
          </p>
        </section>
      </Prose>

      {/* <div className="flex justify-between items-center gap-4">
        <div className="flex items-center gap-3"></div>

        <div className="flex gap-2 items-center">
          <Button size="lg" className="w-full sm:w-auto">
            Contact Us
          </Button>
        </div>
      </div> */}
    </Container>
  );
}
