import type { ReactNode } from "react";
import { Container } from "@/components/craft";
import { SecondaryPageHeaderImage } from "@/components/secondary-page-header-image";
import { TypewriterTitle } from "@/components/typewriter-title";
import { cn } from "@/lib/utils";

export default function SecondaryPageHeader({
  title,
  subtitle,
  imgSrc = "",
  alt = "Header Image",
  fadeInImage = true,
  fadeToPage = false,
  children,
}: {
  title: string;
  subtitle?: ReactNode | string;
  imgSrc?: string;
  alt?: string;
  fadeInImage?: boolean;
  fadeToPage?: boolean;
  children?: ReactNode;
}) {
  return (
    <header
      className={cn("relative overflow-hidden", !fadeToPage && "border-b")}
    >
      <div
        className={cn(
          "absolute inset-0 bg-linear-to-br from-[#040182]/10 to-transparent dark:from-[#403dba]/35",
          fadeToPage &&
            "mask-[linear-gradient(to_bottom,black_45%,transparent)]",
        )}
      >
        {imgSrc && (
          <SecondaryPageHeaderImage
            key={imgSrc}
            src={imgSrc}
            alt={alt}
            fadeIn={fadeInImage}
          />
        )}
      </div>

      <Container
        className={cn(
          "relative z-10 py-14 sm:py-20",
          fadeToPage && "py-23 sm:py-32",
        )}
      >
        <h1 className="wrap-anywhere font-serif text-4xl tracking-tight sm:text-5xl">
          <TypewriterTitle text={title} />
        </h1>
        {subtitle && (
          <p className="mt-4 max-w-2xl text-lg leading-relaxed text-[#535353] dark:text-muted-foreground">
            {subtitle}
          </p>
        )}
        {children && (
          <div className="mt-7 flex flex-wrap gap-3">{children}</div>
        )}
      </Container>
    </header>
  );
}
