import type { Metadata } from "next";
import Link from "next/link";
import {
  Accessibility,
  Gauge,
  Globe,
  HeartHandshake,
  LifeBuoy,
  Search,
} from "lucide-react";
import { Container } from "@/components/craft";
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
        imgSrc="https://www.alfredorafael.com/wp-content/uploads/2026/12/Working2-scaled-e1796086905178.png"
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

      <Container className="py-12 sm:py-16">
        <section aria-labelledby="website-services">
          <h2
            id="website-services"
            className="mb-6 -mt-6 text-3xl font-medium tracking-tight"
          >
            What can I do for you?
          </h2>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {services.map(({ title, icon: Icon, description, details }) => (
              <article
                key={title}
                className="flex min-w-0 flex-col rounded-2xl border border-border bg-card p-6 text-card-foreground shadow-sm"
              >
                <span className="mb-6 inline-flex self-start rounded-full bg-muted p-2.5">
                  <Icon
                    aria-hidden="true"
                    className="size-5 text-[#040182] dark:text-indigo-300"
                  />
                </span>
                <h3 className="text-xl font-semibold tracking-tight">
                  {title}
                </h3>
                <p className="mb-6 mt-3 text-sm leading-relaxed text-muted-foreground">
                  {description}
                </p>
                <ul className="flex-1 list-disc space-y-2 border-t border-border pt-4 pl-5 text-sm leading-relaxed">
                  {details.map((detail) => (
                    <li key={detail}>{detail}</li>
                  ))}
                </ul>
              </article>
            ))}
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
