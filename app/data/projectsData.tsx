export type Project = {
  id: string;
  title: string;
  imageUrl: string;
  imageAlt?: string;
  innerImageUrl?: string;
  // Extended data for modal
  fullDescription: string;
  details: {
    liveUrl?: string;
    github?: string;
  };
  gallery?: string[]; // Additional images
  technologies?: string[];
};

export const projectsData: Project[] = [
  {
    id: "TRN",
    title: "Trane Residential",
    imageUrl:
      "https://www.alfredorafael.com/wp-content/uploads/2026/01/TRN-Project.png",
    fullDescription:
      "At Trane Technologies, I built reusable React and Next.js components for Trane Residential using TypeScript and Tailwind CSS. I contributed to a multistep warranty application, implementing shared form state, validation, and API-backed customer workflows.",
    details: {
      liveUrl: "https://trane.com/residential",
      github: "Private Repository",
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
    imageUrl:
      "https://www.alfredorafael.com/wp-content/uploads/2026/01/AMS-Project2.png",
    fullDescription:
      "I contributed frontend components to American Standard Air while working at Trane Technologies. I also supported the headless WordPress publishing workflow, using Advanced Custom Fields and customized admin interfaces to help content and SEO teams manage site content.",
    details: {
      liveUrl: "https://www.americanstandardair.com/",
      github: "1,200 sq ft",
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
    imageUrl:
      "https://www.alfredorafael.com/wp-content/uploads/2026/01/MIT-Project.png",
    fullDescription:
      "I develop and modernize interfaces across more than 30 WordPress websites for MIT’s Department of Chemical Engineering. I use HTML, CSS, and JavaScript to maintain responsive, cross-browser experiences and support WCAG 2.1 and Section 508 accessibility requirements. I also troubleshoot site issues and provide documentation and training for WordPress administrators.",
    details: {
      liveUrl: "https://cheme.mit.edu/",
      github: "Private Repository",
    },
    technologies: ["WordPress", "HTML", "CSS", "JavaScript"],
  },
  {
    id: "REL",
    title: "Relata US",
    imageUrl:
      "https://www.alfredorafael.com/wp-content/uploads/2026/11/Relata-Thumbnail.png",
    fullDescription:
      "I built Relata’s marketing website with Next.js, TypeScript, and Tailwind CSS. The site introduces the agency’s digital communications and creative services, presents the team, and uses EmailJS to handle inquiries.",
    details: {
      liveUrl: "https://relata.us/",
      github: "",
    },
    technologies: ["Next.js", "TypeScript", "Tailwind CSS", "EmailJS"],
  },
  {
    id: "ML",
    title: "Merrill Lynch - BofA",
    imageUrl:
      "https://www.alfredorafael.com/wp-content/uploads/2026/01/ML-Project2.png",
    fullDescription:
      "At Merrill Lynch, I translated UX designs into responsive landing pages using HTML, CSS, JavaScript, and jQuery. I maintained time-sensitive content for internal and client-facing financial applications in Documentum CMS and coordinated releases with design, development, and business stakeholders.",
    details: {
      liveUrl: "https://www.merrilledge.com/education-savings/529",
      github: "",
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
    imageUrl:
      "https://www.alfredorafael.com/wp-content/uploads/2026/01/DAC-Project.png",
    fullDescription:
      "A modern Next.js application built for an architecture firm, showcasing their portfolio and services with a sleek, user-friendly design.",
    details: {
      liveUrl: "https://dacarch.com/",
      github: "",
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
