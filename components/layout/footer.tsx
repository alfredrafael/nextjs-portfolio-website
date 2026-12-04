import Link from "next/link";
import { Mail } from "lucide-react";

import { mainMenu } from "@/app/data/navsData";
import { Container } from "@/components/craft";
import Logo from "@/components/icons/logo";
import { siteConfig } from "@/site.config";

export function Footer() {
  return (
    <footer className="not-prose border-t border-border bg-linear-to-br from-[#040182]/8 via-background to-background dark:from-[#818cf8]/12">
      <Container className="py-0 sm:py-0">
        <div className="flex flex-col gap-6 py-8 sm:py-10 md:flex-row md:items-center md:justify-between">
          <div className="flex items-center gap-4">
            <span
              aria-hidden="true"
              className="grid size-14 shrink-0 place-items-center rounded-xl border border-border bg-card shadow-sm"
            >
              <Logo className="iconBlue" width={49} height={49} />
            </span>
            {/* <div className="min-w-0">
              <p className="font-serif text-xl leading-tight tracking-tight text-foreground sm:text-2xl">
                {siteConfig.author_name}
              </p>
              <p className="mt-1 text-sm text-muted-foreground">
                Front-End Software Engineer
              </p>
            </div> */}
          </div>

          <div className="flex flex-wrap items-center gap-x-5 gap-y-3">
            <nav aria-label="Footer">
              <ul className="flex flex-wrap items-center gap-x-5 gap-y-1">
                {Object.entries(mainMenu)
                  .filter(([, href]) => href !== "/")
                  .map(([label, href]) => (
                    <li key={href}>
                      <Link
                        href={href}
                        className="inline-flex min-h-11 items-center rounded-sm text-sm font-medium text-muted-foreground capitalize underline-offset-4 hover:text-foreground hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
                      >
                        {label}
                      </Link>
                    </li>
                  ))}
              </ul>
            </nav>
            <Link
              href="/contact"
              className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-border bg-card px-4 text-sm font-semibold text-card-foreground shadow-sm transition-colors hover:bg-accent hover:text-accent-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
            >
              <Mail aria-hidden="true" className="size-4" />
              Contact
            </Link>
          </div>
        </div>

        <p className="border-t border-border py-4 text-xs text-muted-foreground">
          &copy; {new Date().getFullYear()} {siteConfig.author_name}
        </p>
      </Container>
    </footer>
  );
}
