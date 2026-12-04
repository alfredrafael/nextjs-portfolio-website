import Image from "next/image";
import type { ReactNode } from "react";
import { Container } from "@/components/craft";
import { TypewriterTitle } from "@/components/typewriter-title";

export default function SecondaryPageHeader({
  title,
  subtitle,
  imgSrc = "",
  alt = "Header Image",
  children,
}: {
  title: string;
  subtitle?: ReactNode | string;
  imgSrc?: string;
  alt?: string;
  children?: ReactNode;
}) {
  return (
    <header className="relative overflow-hidden border-b bg-linear-to-br from-[#040182]/10 to-transparent dark:from-[#403dba]/35">
      {imgSrc && (
        <div className="absolute inset-0 z-0">
          <Image
            src={imgSrc}
            className="h-full w-full object-cover"
            fill
            preload
            unoptimized={imgSrc.startsWith("/images/headers/")}
            alt={alt}
          />
          <div className="absolute inset-0 bg-background/80 dark:bg-background/85" />
        </div>
      )}

      <Container className="relative z-10 py-14 sm:py-20">
        <h1 className="font-serif text-4xl tracking-tight sm:text-5xl">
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
