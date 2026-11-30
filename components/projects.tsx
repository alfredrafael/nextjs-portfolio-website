"use client";

import Image from "next/image";
import * as Dialog from "@radix-ui/react-dialog";
import { Section, Prose } from "@/components/craft";
import { ExternalLink } from "lucide-react";
import Modal from "@/components/modal";

// Define the project data type
type Project = {
  id: string;
  title: string;
  description: string;
  imageUrl: string;
  imageAlt?: string;
  innerImageUrl?: string;
  // Extended data for modal
  fullDescription: string;
  details: {
    liveUrl?: string;
    github?: string;
    type?: string;
  };
  gallery?: string[]; // Additional images
  technologies?: string[];
};

// Your project data
const projectsData: Project[] = [
  {
    id: "TRN",
    title: "Trane Residential",
    description: "",
    imageUrl:
      "https://www.alfredorafael.com/wp-content/uploads/2026/01/TRN-Project.png",
    fullDescription:
      "At Trane Technologies, I built reusable React and Next.js components for Trane Residential using TypeScript and Tailwind CSS. I contributed to a multistep warranty application, implementing shared form state, validation, and API-backed customer workflows.",
    details: {
      liveUrl: "https://trane.com/residential",
      github: "Private Repository",
      type: "Full Time Job",
    },
    gallery: [
      "https://dacarch.com/wp-content/uploads/2026/01/project-rendering.png",
      // Add more images as needed
    ],
    technologies: [
      "WordPress",
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "React.js",
      "GraphQL",
    ],
  },
  {
    id: "AMS",
    title: "American Standard Air",
    description: "",
    imageUrl:
      "https://www.alfredorafael.com/wp-content/uploads/2026/01/AMS-Project2.png",
    fullDescription:
      "I contributed frontend components to American Standard Air while working at Trane Technologies. I also supported the headless WordPress publishing workflow, using Advanced Custom Fields and customized admin interfaces to help content and SEO teams manage site content.",
    details: {
      liveUrl: "https://www.americanstandardair.com/",
      github: "1,200 sq ft",
      type: "Commercial",
    },
    technologies: [
      "WordPress",
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "React.js",
      "GraphQL",
    ],
  },
  {
    id: "MIT",
    title: "MIT ChemE",
    description: "Dunedin, Florida",
    imageUrl:
      "https://www.alfredorafael.com/wp-content/uploads/2026/01/MIT-Project.png",
    fullDescription:
      "I develop and modernize interfaces across more than 30 WordPress websites for MIT’s Department of Chemical Engineering. I use HTML, CSS, and JavaScript to maintain responsive, cross-browser experiences and support WCAG 2.1 and Section 508 accessibility requirements. I also troubleshoot site issues and provide documentation and training for WordPress administrators.",
    details: {
      liveUrl: "https://cheme.mit.edu/",
      github: "Private Repository",
      type: "Part-time Work",
    },
    technologies: ["WordPress", "HTML", "CSS", "JavaScript"],
  },
  {
    id: "REL",
    title: "Relata US",
    description: "Dunedin, Florida",
    imageUrl:
      "https://www.alfredorafael.com/wp-content/uploads/2026/11/Relata-Thumbnail.png",
    fullDescription:
      "I built Relata’s marketing website with Next.js, TypeScript, and Tailwind CSS. The site introduces the agency’s digital communications and creative services, presents the team, and uses EmailJS to handle inquiries.",
    details: {
      liveUrl: "https://relata.us/",
      github: "",
      type: "Residential",
    },
    technologies: ["Next.js", "TypeScript", "Tailwind CSS", "EmailJS"],
  },
  {
    id: "ML",
    title: "Merrill Lynch - BofA",
    description: "",
    imageUrl:
      "https://www.alfredorafael.com/wp-content/uploads/2026/01/ML-Project2.png",
    fullDescription:
      "At Merrill Lynch, I translated UX designs into responsive landing pages using HTML, CSS, JavaScript, and jQuery. I maintained time-sensitive content for internal and client-facing financial applications in Documentum CMS and coordinated releases with design, development, and business stakeholders.",
    details: {
      liveUrl: "https://www.merrilledge.com/education-savings/529",
      github: "",
      type: "Contract Work",
    },
    technologies: [
      "HTML5",
      "CSS",
      "jQuery",
      "JavaScript",
      "Jira",
      "Documentum CMS",
    ],
  },
  {
    id: "DAC",
    title: "DAC Architects",
    description: "Dunedin, Florida",
    imageUrl:
      "https://www.alfredorafael.com/wp-content/uploads/2026/01/DAC-Project.png",
    fullDescription:
      "A modern Next.js application built for an architecture firm, showcasing their portfolio and services with a sleek, user-friendly design.",
    details: {
      liveUrl: "https://dacarch.com/",
      github: "",
      type: "Residential",
    },
    technologies: [
      "WordPress",
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "React.js",
      "GraphQL",
    ],
  },
];

function ProjectCard({ title, imageUrl }: Project) {
  return (
    <Dialog.Trigger asChild>
      <button
        type="button"
        className="group relative overflow-hidden rounded-lg text-left shadow-md transition-transform hover:scale-[1.02] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring border border-accent-foreground/25"
      >
        {/* Image */}
        <div className="relative aspect-video w-full">
          <Image
            src={imageUrl || "/placeholder.svg"}
            alt=""
            fill
            className="object-cover transition-transform duration-500 group-hover:scale-105"
          />
          {/* Dark overlay gradient */}
          <div className="absolute inset-0 bg-linear-to-t from-black/90 via-black/60 via-black/40 to-black/5" />
        </div>

        {/* Overlay text */}
        <div className="absolute inset-x-0 bottom-0 p-6 text-foreground">
          <h3 className="mb-2 text-xl font-bold leading-tight text-white">
            {title}
          </h3>
        </div>
      </button>
    </Dialog.Trigger>
  );
}

function ProjectModalContent({ project }: { project: Project }) {
  return (
    <div className="space-y-6">
      {/* Main Image */}
      <div className="relative w-full aspect-video rounded-lg overflow-hidden border">
        <Image
          src={project.imageUrl}
          alt={project.imageAlt || project.title}
          fill
          className="object-cover"
        />
      </div>
      <div className="flex flex-wrap gap-2">
        {project.technologies?.map((tech) => (
          <span
            key={tech}
            className="rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold text-primary"
          >
            {tech}
          </span>
        ))}
      </div>
      {project.details.liveUrl && (
        <a
          className="inline-flex items-center gap-2 font-medium textBlue"
          href={project.details.liveUrl}
          target="_blank"
          rel="noopener noreferrer"
        >
          View the {project.title} website
          <ExternalLink aria-hidden="true" className="size-4 shrink-0" />
        </a>
      )}

      {/* Full Description */}
      <div>
        <h2 className="font-semibold text-accent-foreground mb-2">
          About This Project
        </h2>
        <p className="text-accent-foreground leading-relaxed">
          {project.fullDescription}
        </p>
      </div>
    </div>
  );
}
export default function Projects() {
  return (
    <Section className="px-6 max-w-6xl mx-auto" id="projects">
      <Prose className="pb-8 text-center">
        <h2>Portfolio</h2>
      </Prose>
      <div className="grid md:grid-cols-3 gap-4 mt-6 mb-18">
        {projectsData.map((project) => (
          <Dialog.Root key={project.id}>
            <ProjectCard {...project} />
            <Modal title={project.title}>
              <ProjectModalContent project={project} />
            </Modal>
          </Dialog.Root>
        ))}
      </div>
    </Section>
  );
}
