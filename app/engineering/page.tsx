import type { Metadata } from "next";
import Link from "next/link";
import {
  Accessibility,
  Award,
  BriefcaseBusiness,
  Code2,
  DollarSign,
  IdCard,
  MessageCircle,
  ShieldCheck,
  Users2,
} from "lucide-react";
import { Container } from "@/components/craft";
import SecondaryPageHeader from "@/components/secondaryPageHeader";
import { Button } from "@/components/ui/button";
import { certificationsData, skillsData } from "@/app/data/resumeData";

const description =
  "Alfredo Pabon builds accessible front ends with React, Next.js, and TypeScript, including reusable components and CMS integrations.";

export const metadata: Metadata = {
  title: "Front-End Engineering | Alfredo R. Pabon",
  description,
  alternates: { canonical: "/engineering" },
};

const experience = [
  {
    company: "Trane Technologies",
    focus: "React and customer workflows",
    description:
      "Built reusable React components for a headless CMS and contributed to an API-backed warranty application, including form validation, shared state, and automated tests.",
  },
  {
    company: "M.I.T.",
    focus: "WordPress and accessibility",
    description:
      "Modernized interfaces across more than 30 WordPress sites, supported accessibility requirements, and built publishing tools that site administrators could maintain.",
  },
  {
    company: "Merrill Lynch",
    focus: "Responsive front-end development",
    description:
      "Translated UX designs into responsive landing pages and coordinated releases for internal and client-facing financial applications.",
  },
];

const highlights = [
  {
    icon: IdCard,
    title: "Are you a U.S. citizen?",
    description: "Yes, I'm a U.S. citizen and a proud U.S. Army veteran.",
  },
  {
    icon: ShieldCheck,
    title: "Will you need sponsorship?",
    description:
      "No. I don't require employment sponsorship now or in the future.",
  },
  {
    icon: BriefcaseBusiness,
    title: "Have you worked for our company before?",
    description:
      "No. If checking for prior employment, my résumé lists the companies I've worked for.",
  },
  {
    icon: MessageCircle,
    title: "What are your preferred pronouns?",
    description:
      "Nope, normal! The way we used to talk to each other back in the 90's, 2000's, and the early 2010's.",
  },
  {
    icon: Users2,
    title: "How do you work with other teams?",
    description:
      "I work directly with product managers, designers, publishers, and backend engineers. We use Jira to track work, Figma to review designs, and Git to collaborate on code.",
  },
  {
    icon: Code2,
    title: "What front-end technologies do you work with?",
    description:
      "I use React, Next.js, and TypeScript to build reusable components and connect interfaces to APIs. I also have experience building publishing tools in WordPress.",
  },
  {
    icon: DollarSign,
    title: "What are your salary expectations?",
    description:
      "It depends on the role, responsibilities, and overall compensation package. I'll be happy to take a paycut for the right opportunity.",
  },
  {
    icon: Accessibility,
    title: "Do you have experience with web accessibility?",
    description:
      "Yes. At MIT, I supported accessibility requirements while modernizing interfaces across more than 30 WordPress sites.",
  },
];

export default function EngineeringPage() {
  return (
    <main className="soft-blue-gradient">
      <SecondaryPageHeader
        imgSrc="https://www.alfredorafael.com/wp-content/uploads/2026/12/pexels-nemuel-6424584.jpg"
        title="Front-End Engineering"
        subtitle={
          <>
            I build accessible web applications with React, Next.js, and
            TypeScript. <br />
            My work includes reusable components, API-backed workflows, and CMS
            integrations that make it easier to publish content.
          </>
        }
      >
        <Button asChild variant="buttonBlue" size="lg">
          <Link href="/resume">View résumé</Link>
        </Button>
        <Button asChild variant="outline" size="lg">
          <Link href="/#projects">View Projects</Link>
        </Button>
      </SecondaryPageHeader>

      <Container className="py-12 sm:py-16">
        <section aria-labelledby="engineering-highlights" className="mb-14">
          <h2
            id="engineering-highlights"
            className="mb-6 text-3xl font-medium tracking-tight"
          >
            Frequently Asked Questions
          </h2>
          <p className="mb-6 text-[#565656] dark:text-muted-foreground">
            Hiring managers and online applications tend to ask these so often I
            felt like making a checklist. I am sure some HR will still ask
            anyway.
          </p>
          <hr className="mb-8 border-t-[#848687]! dark:border-t-[#495057]!" />
          <div className="grid gap-5 sm:grid-cols-2">
            {highlights.map(({ icon: Icon, title, description }) => (
              <div key={title} className="flex min-w-0 gap-4">
                <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-muted">
                  <Icon
                    aria-hidden="true"
                    className="size-5 text-[#040182] dark:text-indigo-300"
                  />
                </span>
                <div>
                  <h3 className="text-lg font-semibold tracking-tight">
                    {title}
                  </h3>
                  <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                    {description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* <section aria-labelledby="engineering-experience" className="mb-14">
          <h2
            id="engineering-experience"
            className="mb-6 text-3xl font-medium tracking-tight"
          >
            Selected experience
          </h2>
          <hr className="mb-8 border-t-[#848687]! dark:border-t-[#495057]!" />
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {experience.map(({ company, focus, description }) => (
              <article
                key={company}
                className="flex min-w-0 flex-col rounded-2xl border border-border bg-card p-6 text-card-foreground shadow-sm"
              >
                <span className="mb-6 self-start rounded-full bg-muted px-3 py-1 text-xs font-medium text-muted-foreground">
                  {focus}
                </span>
                <h3 className="text-xl font-semibold tracking-tight">
                  {company}
                </h3>
                <p className="mt-4 border-t border-border pt-4 text-sm leading-relaxed text-muted-foreground">
                  {description}
                </p>
              </article>
            ))}
          </div>
        </section>

        <section aria-labelledby="engineering-skills" className="mb-14">
          <h2
            id="engineering-skills"
            className="mb-6 text-3xl font-medium tracking-tight"
          >
            Technical skills
          </h2>
          <hr className="mb-8 border-t-[#848687]! dark:border-t-[#495057]!" />
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {skillsData.map((category) => (
              <div
                key={category.title}
                className="rounded-2xl border border-border bg-card p-6 text-card-foreground shadow-sm"
              >
                <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-muted-foreground">
                  {category.title}
                </h3>
                <ul className="flex flex-wrap gap-2">
                  {category.skills.map((skill) => (
                    <li
                      key={skill}
                      className="rounded-full bg-muted px-3 py-1 text-xs font-medium text-muted-foreground"
                    >
                      {skill}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section> */}

        {/* <section aria-labelledby="engineering-certifications" className="mb-14">
          <h2
            id="engineering-certifications"
            className="mb-6 text-3xl font-medium tracking-tight"
          >
            Certifications
          </h2>
          <ul className="flex flex-wrap gap-3">
            {certificationsData.map((certification) => (
              <li
                key={certification}
                className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-4 py-2 text-sm font-medium text-card-foreground shadow-sm"
              >
                <Award aria-hidden="true" className="size-4 text-[#040182] dark:text-indigo-300" />
                {certification}
              </li>
            ))}
          </ul>
        </section> 

        <Button asChild variant="outline" className="mt-8">
          <Link href="/#projects">View portfolio projects</Link>
        </Button>
        */}
      </Container>
    </main>
  );
}
