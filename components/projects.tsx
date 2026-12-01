"use client";

import Image from "next/image";
import * as Dialog from "@radix-ui/react-dialog";
import { Section, Prose } from "@/components/craft";
import { ExternalLink } from "lucide-react";
import Modal from "@/components/modal";
import { projectsData, type Project } from "@/app/data/projectsData";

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
          className="inline-flex items-center gap-2 mb-1 font-medium textBlue ml-0.5"
          href={project.details.liveUrl}
          target="_blank"
          rel="noopener noreferrer"
        >
          Click to view {project.title}'s website
          <ExternalLink aria-hidden="true" className="size-4 shrink-0" />
        </a>
      )}

      {/* Full Description */}
      <div className="ml-1">
        <h2 className="font-bold text-accent-foreground mb-2">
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
    <Section className="px-6 max-w-6xl mx-auto scroll-mt-10" id="projects">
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
