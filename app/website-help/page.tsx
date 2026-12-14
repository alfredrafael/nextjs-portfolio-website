import type { Metadata } from "next";
import Link from "next/link";
import {
  Accessibility,
  Check,
  Gauge,
  Globe,
  HeartHandshake,
  LifeBuoy,
  Search,
} from "lucide-react";
import { Container } from "@/components/craft";
import { FadeInView } from "@/components/fade-in-view";
import SecondaryPageHeader from "@/components/secondaryPageHeader";
import { Button } from "@/components/ui/button";
import WebsiteHelpContactButton from "./contact-modal-button";

const description =
  "Custom websites, accessibility reviews, technical SEO, hosting support, and nonprofit tools for small organizations.";

export const metadata: Metadata = {
  title: "Website Help | Alfredo R. Pabon",
  description,
  alternates: { canonical: "/website-help" },
};

const services = [
  {
    title: "Custom website design and development",
    icon: Globe,
    description:
      "Launch a new site or give your current one a clearer structure and a design that fits your organization.",
    details: [
      "Responsive layouts built around what visitors need to find or do",
      "Editable pages, forms, integrations, and optional digital contact cards",
      "Site files and handoff guidance so you can choose where to host",
    ],
  },
  {
    title: "Accessibility reviews and fixes",
    icon: Accessibility,
    description:
      "Find barriers that make your website harder to use and get a practical plan to address them.",
    details: [
      "Review keyboard navigation, contrast, form labels, and page structure against relevant WCAG criteria",
      "Prioritize findings by their impact on visitors and make fixes on the pages you use most",
    ],
  },
  {
    title: "Technical SEO and AI search",
    icon: Search,
    description:
      "Make it easier for search engines and AI-powered search tools to understand what you offer and which pages matter.",
    details: [
      "Review crawlability, indexing, metadata, and internal links",
      "Add structured data and review how your organization appears across local listings",
      "Scope Search Console setup, AI crawler directives, content recommendations, and reporting as needed",
    ],
  },
  {
    title: "Website speed and performance",
    icon: Gauge,
    description:
      "Find what slows down your most important pages and make them load faster, especially on phones.",
    details: [
      "Review Core Web Vitals and identify slow images, scripts, or layout shifts",
      "Measure the pages before and after the changes",
    ],
  },
  {
    title: "Hosting and ongoing support",
    icon: LifeBuoy,
    description:
      "Get help choosing a host, moving your site, or keeping it running after launch.",
    details: [
      "Plan migrations, backups, updates, and uptime monitoring",
      "Agree on routine maintenance and how to handle new pages or features",
    ],
  },
  {
    title: "Website tools for nonprofits",
    icon: HeartHandshake,
    description:
      "Give staff a simpler way to manage site content, donor and volunteer records, and event sign-ups.",
    details: [
      "Set up a content editor staff can use to publish pages and upload media",
      "Scope a CRM, volunteer schedules, and event registration with reminders",
      "Connect the tools your team already uses or build a workflow around your needs",
    ],
  },
];

export default function WebsiteHelpPage() {
  return (
    <main className="soft-blue-gradient">
      <SecondaryPageHeader
        imgSrc="/images/headers/website-help.webp"
        fadeInImage={false}
        title="Website Help"
        subtitle={
          <>
            <span className="mt-8 block">
              I help small businesses and nonprofits launch new websites,
              improve existing ones, and give their teams better tools to run
              them.
            </span>
          </>
        }
      >
        <WebsiteHelpContactButton />
      </SecondaryPageHeader>

      <Container>
        <section aria-labelledby="website-services">
          <h2
            id="website-services"
            className="mb-6 text-3xl font-medium tracking-tight"
          >
            What can I do for you?
          </h2>
          <p className="mb-6 text-[#565656] dark:text-muted-foreground">
            I offer a range of services to help you get the most out of your
            website, from planning and design to ongoing support and tools for
            your team.
          </p>
          <hr className="mb-8 md:mt-10 md:mb-12 border-t-[#848687]! dark:border-t-[#495057]!" />
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
            {services.map(
              ({ title, icon: Icon, description, details }, index) => (
                <FadeInView
                  key={title}
                  as="article"
                  index={index}
                  className="relative flex min-w-0 flex-col overflow-hidden rounded-2xl border border-border bg-card p-5 text-card-foreground shadow-sm sm:p-6"
                >
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 top-0 h-32 bg-linear-to-b from-indigo-500/8 to-transparent dark:from-indigo-400/12"
                  />
                  <div className="relative flex items-center gap-3 border-b border-border/70 pb-4">
                    <span className="grid size-12 shrink-0 place-items-center rounded-xl border border-indigo-200/80 bg-indigo-50 text-[#040182] shadow-sm dark:border-indigo-400/25 dark:bg-indigo-400/10 dark:text-indigo-300">
                      <Icon aria-hidden="true" className="size-6" />
                    </span>
                    <h3 className="min-w-0 text-balance text-xl leading-snug font-semibold tracking-tight">
                      {title}
                    </h3>
                  </div>
                  <p className="relative mt-4 mb-5 text-base leading-relaxed text-neutral-700 dark:text-muted-foreground">
                    {description}
                  </p>
                  <ul
                    role="list"
                    className="mt-auto space-y-3 rounded-xl border border-border/80 bg-muted/50 p-4 text-sm leading-relaxed"
                  >
                    {details.map((detail) => (
                      <li key={detail} className="flex gap-2.5">
                        <Check
                          aria-hidden="true"
                          className="mt-1 size-3.5 shrink-0 text-[#040182] dark:text-indigo-300"
                        />
                        <span>{detail}</span>
                      </li>
                    ))}
                  </ul>
                </FadeInView>
              ),
            )}
          </div>
        </section>

        {/* <section className="mt-10 border-t pt-8">
          <h2 className="text-2xl font-medium tracking-tight">
            Recent website project
          </h2>
          <h3 className="mt-4 text-lg font-semibold">Relata US</h3>
          <p className="mt-2 max-w-2xl text-muted-foreground">
            I built a marketing site for Relata that explains the agency’s
            communications and creative services, introduces its team, and gives
            prospective clients a way to send an inquiry.
          </p>
          <Button asChild variant="link" className="mt-2 px-0">
            <a href="https://relata.us/">Visit the Relata website</a>
          </Button>
        </section> */}

        <section className="mt-10 rounded-2xl border border-border bg-card p-6 text-card-foreground shadow-sm sm:p-8">
          <h2 className="text-2xl font-medium tracking-tight">
            Get a project quote
          </h2>
          <p className="mt-3 max-w-2xl text-muted-foreground">
            Share your current site, what you want to improve, and any
            deadlines. I’ll suggest a scope and an estimate based on what you
            need. If you want ongoing support, we can discuss what to include.
          </p>
          <Button asChild variant="buttonBlue" className="mt-5">
            <Link href="/contact">Request a quote</Link>
          </Button>
        </section>
      </Container>
    </main>
  );
}
