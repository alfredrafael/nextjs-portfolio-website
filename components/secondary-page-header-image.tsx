"use client";

import Image from "next/image";
import { useState } from "react";
import { cn } from "@/lib/utils";

export function SecondaryPageHeaderImage({
  src,
  alt,
  fadeIn,
}: {
  src: string;
  alt: string;
  fadeIn: boolean;
}) {
  const [loaded, setLoaded] = useState(false);

  return (
    <div
      className={cn(
        "absolute inset-0",
        fadeIn &&
          "motion-safe:transition-opacity motion-safe:duration-700 motion-safe:ease-in-out",
        fadeIn && !loaded && "opacity-0 [@media(scripting:none)]:opacity-100",
      )}
    >
      <Image
        src={src}
        alt={alt}
        className="h-full w-full object-cover"
        fill
        preload
        unoptimized={src.startsWith("/images/headers/")}
        onLoad={(event) => setLoaded(event.currentTarget.naturalWidth > 0)}
      />
      <div className="absolute inset-0 bg-background/80 dark:bg-background/85" />
    </div>
  );
}
