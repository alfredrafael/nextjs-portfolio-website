import type { Metadata } from "next";
import Link from "next/link";
import type { ReactNode } from "react";
import { FaqDescription } from "./faq-description";
import { FadeInView } from "@/components/fade-in-view";
import { Award } from "lucide-react";
import { faqItems } from "@/app/engineering/data";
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

export default function EngineeringPage() {
  return (
    <main className="soft-blue-gradient">
      <SecondaryPageHeader
        imgSrc="/images/headers/engineering.webp"
        fadeInImage={false}
        title="Software Engineering"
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
        <Button asChild variant="outline" size="lg" className="shadow-sm">
          <Link href="/#projects">View Projects</Link>
        </Button>
      </SecondaryPageHeader>

      <Container className="py-12 sm:py-16">
        <section aria-labelledby="engineering-highlights" className="mb-14">
          <h2
            id="engineering-highlights"
            className="mb-6 text-3xl font-medium tracking-tight"
          >
            Non-technical FAQ's
          </h2>
          <p className="mb-6 text-[#565656] dark:text-muted-foreground">
            Hiring managers and job applications tend to ask these, so here are
            my answers.
          </p>
          <hr className="mb-8 border-t-[#848687]! dark:border-t-[#495057]!" />
          <div className="grid gap-5 sm:grid-cols-2">
            {faqItems.map(({ icon: Icon, title, description }, index) => (
              <FadeInView
                key={title}
                index={index}
                className="flex min-w-0 gap-4 rounded-2xl bg-card px-4 pt-6 pb-8 text-card-foreground shadow-md dark:bg-muted/50 dark:ring-1 dark:ring-border"
              >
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
                  <FaqDescription>{description}</FaqDescription>
                </div>
              </FadeInView>
            ))}
          </div>
        </section>

        {/* 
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
        </section>

        <section aria-labelledby="engineering-certifications" className="mb-14">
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
                <Award
                  aria-hidden="true"
                  className="size-4 text-[#040182] dark:text-indigo-300"
                />
                {certification}
              </li>
            ))}
          </ul>
        </section> */}

        <Button asChild variant="outline" className="mt-8">
          <Link href="/#projects">View portfolio projects</Link>
        </Button>
      </Container>
    </main>
  );
}
