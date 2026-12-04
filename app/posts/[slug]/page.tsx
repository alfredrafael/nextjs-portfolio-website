import {
  getPostBySlug,
  getFeaturedMediaById,
  getAuthorById,
  getCategoryById,
  getAllPostSlugs,
} from "@/lib/wordpress";
import { generateContentMetadata, stripHtml } from "@/lib/metadata";

import { Section, Container, Article, Prose } from "@/components/craft";
import { badgeVariants } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import SecondaryPageHeader from "@/components/secondaryPageHeader";

export const dynamic = "force-dynamic";

export async function generateStaticParams() {
  return await getAllPostSlugs();
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPostBySlug(slug);

  if (!post) {
    return {};
  }

  const featuredMedia = post.featured_media
    ? await getFeaturedMediaById(post.featured_media)
    : null;

  return generateContentMetadata({
    title: post.title.rendered,
    description: stripHtml(post.excerpt.rendered),
    slug: post.slug,
    basePath: "posts",
    image: featuredMedia?.source_url
      ? {
          url: featuredMedia.source_url,
          width: featuredMedia.media_details?.width,
          height: featuredMedia.media_details?.height,
          alt: featuredMedia.alt_text,
        }
      : undefined,
  });
}

export default async function Page({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = await getPostBySlug(slug);

  if (!post) {
    notFound();
  }

  const featuredMedia = post.featured_media
    ? await getFeaturedMediaById(post.featured_media)
    : null;
  const author = await getAuthorById(post.author);
  const date = new Date(post.date).toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
  });
  const category = await getCategoryById(post.categories[0]);

  return (
    <Section
      id="postContentPage"
      className="bg-linear-to-b from-accent-foreground/5 to-background dark:from-accent-foreground/10 pt-0!"
    >
      {featuredMedia?.source_url ? (
        <SecondaryPageHeader
          title={stripHtml(post.title.rendered)}
          imgSrc={featuredMedia.source_url}
          alt={featuredMedia.alt_text || stripHtml(post.title.rendered)}
          subtitle={stripHtml(post.excerpt.rendered)}
          fadeToPage
        />
      ) : (
        <Container className="pb-0! pt-1! md:pt-6! -mb-6">
          <div className="max-w-2xl">
            <h1
              className="my-4 wrap-anywhere text-2xl font-semibold md:text-3xl"
              dangerouslySetInnerHTML={{
                __html: post.title.rendered,
              }}
            />
            <hr className="my-7 border-t-[#848687]! dark:border-t-[#495057]!" />
          </div>
        </Container>
      )}
      <Container className="relative -mt-8 min-h-screen overflow-x-hidden pb-16 before:pointer-events-none before:absolute before:inset-x-6 before:top-0 before:border-t before:border-muted-foreground sm:before:right-0 sm:before:left-8">
        {/* Guard against wide tables/code blocks in WP content forcing horizontal overflow on mobile */}
        <div
          className="prose prose-lg dark:prose-invert max-w-2xl wrap-break-word [&_pre]:overflow-x-auto [&_table]:block [&_table]:overflow-x-auto [&_table]:max-w-full"
          dangerouslySetInnerHTML={{
            __html: post.content.rendered,
          }}
        />

        <br />
        {category.slug !== "uncategorized" && (
          <>
            <hr className="my-6 border-t-[#848687]! dark:border-t-[#495057]!" />
            <div className="text-sm ml-2 mb-4">Categories:</div>
            <Link
              href={`/posts/?category=${category.id}`}
              className={cn(
                badgeVariants({ variant: "outline" }),
                "no-underline!",
              )}
            >
              {category.name}
            </Link>
          </>
        )}
      </Container>
    </Section>
  );
}
