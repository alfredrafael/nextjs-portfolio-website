// app/personal-messages/[slug]/page.tsx

import { cookies } from "next/headers";
import { redirect, notFound } from "next/navigation";
import SecondaryPageHeader from "@/components/secondaryPageHeader";
import { TypewriterTitle } from "@/components/typewriter-title";

import {
  getPersonalMessageBySlug,
  validatePersonalMessagePassword,
  getProtectedPersonalMessageContent,
  getFeaturedMediaById,
} from "@/lib/wordpress";

import { stripHtml, generateContentMetadata } from "@/lib/metadata";
import { Container, Prose, Section } from "@/components/craft";

import type { Metadata } from "next";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;

  const message = await getPersonalMessageBySlug(slug);

  if (!message) {
    return {};
  }

  const title = stripHtml(message.title.rendered);

  const isProtected = message.password_protected;

  const contentText = stripHtml(message.content.rendered);

  const description = isProtected
    ? "Private message from Alfredo Rafael."
    : contentText.length > 200
      ? `${contentText.slice(0, 200)}...`
      : contentText;

  const featuredMedia = message.featured_media
    ? await getFeaturedMediaById(message.featured_media)
    : null;

  const metadata = generateContentMetadata({
    title,
    description,
    slug: message.slug,
    basePath: "personal-messages",
    image: featuredMedia?.source_url
      ? {
          url: featuredMedia.source_url,
          width: featuredMedia.media_details?.width,
          height: featuredMedia.media_details?.height,
          alt: featuredMedia.alt_text,
        }
      : undefined,
  });

  return {
    ...metadata,
    robots: {
      index: false,
      follow: false,
    },
  };
}

export default async function PersonalMessagePage({
  params,
  searchParams,
}: {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{
    error?: string;
  }>;
}) {
  const { slug } = await params;

  const { error } = await searchParams;

  const message = await getPersonalMessageBySlug(slug);

  if (!message) {
    notFound();
  }

  const cookieKey = `pm_access_${slug}`;

  const isProtected = message.password_protected;

  const cookieStore = await cookies();

  const accessToken = cookieStore.get(cookieKey)?.value;

  /**
   * If this is a protected message and a token
   * exists, ask WordPress to validate the token
   * and return the protected content.
   */
  let protectedContent: string | null = null;

  let tokenIsValid = false;

  if (isProtected && accessToken) {
    const protectedResult = await getProtectedPersonalMessageContent(
      message.id,
      accessToken,
    );

    if (protectedResult.ok && protectedResult.data.success) {
      protectedContent = protectedResult.data.message.content.rendered;

      tokenIsValid = true;
    }
  }

  /**
   * Server action for unlocking the message.
   */
  async function unlockMessage(formData: FormData) {
    "use server";

    if (!message) {
      notFound();
    }

    const entered = String(formData.get("password") ?? "");

    if (!entered) {
      redirect(`/personal-messages/${slug}?error=invalid`);
    }

    const result = await validatePersonalMessagePassword(message.id, entered);

    if (!result.ok || !result.data.success) {
      const cookieStore = await cookies();

      cookieStore.delete({
        name: cookieKey,
        path: `/personal-messages/${slug}`,
      });

      redirect(`/personal-messages/${slug}?error=invalid`);
    }

    if (!result.data.password_required) {
      redirect(`/personal-messages/${slug}`);
    }

    const accessToken = result.data.access_token;

    const cookieStore = await cookies();

    cookieStore.set(cookieKey, accessToken, {
      httpOnly: true,
      sameSite: "lax",
      secure: process.env.NODE_ENV === "production",
      path: `/personal-messages/${slug}`,
      maxAge: result.data.expires_in,
    });

    redirect(`/personal-messages/${slug}`);
  }

  /**
   * Determine whether the message can be shown.
   */
  const hasAccess = !isProtected || tokenIsValid;

  /**
   * Password form
   */
  if (!hasAccess) {
    return (
      <div className="soft-blue-gradient">
        <Container className="max-w-xl py-10">
          <div className="rounded-xl border bg-card p-6 sm:p-8">
            <Prose>
              <h2>Password Protected</h2>

              <p>Enter the password to read this message.</p>
            </Prose>

            <form
              action={unlockMessage}
              className="mt-6 space-y-4"
              suppressHydrationWarning
            >
              <label htmlFor="password" className="block text-sm font-medium">
                Password
              </label>

              <input
                id="password"
                name="password"
                type="password"
                required
                autoComplete="current-password"
                className="h-10 w-full rounded-md border bg-background px-3 text-sm"
                suppressHydrationWarning
              />

              {error === "invalid" && (
                <p className="text-sm text-destructive">
                  Incorrect password. Please try again.
                </p>
              )}

              <button
                type="submit"
                className="inline-flex h-10 items-center rounded-md bg-primary px-4 text-sm font-medium text-primary-foreground"
              >
                View message
              </button>
            </form>
          </div>
        </Container>
      </div>
    );
  }

  /**
   * Use normal REST content for public messages.
   *
   * Use the protected-content endpoint response
   * for password-protected messages.
   */
  const renderedContent = isProtected
    ? (protectedContent ?? "")
    : message.content.rendered;

  const title = stripHtml(message.title.rendered);
  const featuredMedia = message.featured_media
    ? await getFeaturedMediaById(message.featured_media)
    : null;

  return (
    <Section
      id="personalMessageContentPage"
      className="soft-blue-gradient pt-0!"
    >
      {featuredMedia?.source_url ? (
        <div className="mb-6">
          <SecondaryPageHeader
            title={title}
            imgSrc={featuredMedia.source_url}
            alt={featuredMedia.alt_text || title}
            fadeToPage
          />
        </div>
      ) : (
        <Container className="pb-0!">
          <div className="max-w-2xl">
            <h1 className="wrap-anywhere font-serif text-4xl tracking-tight sm:text-5xl">
              <TypewriterTitle text={title} />
            </h1>
            {/* <hr className="my-8 border-t-[#848687]! dark:border-t-[#495057]!" /> */}
          </div>
        </Container>
      )}
      <Container className="relative md:mt-8 mt-4 min-h-screen overflow-x-hidden pb-16 before:pointer-events-none before:absolute before:inset-x-6 before:top-0 before:border-t before:border-muted-foreground sm:before:right-0 sm:before:left-8">
        <div className="max-w-2xl">
          {/* Guard against wide tables/code blocks in WP content forcing horizontal overflow on mobile */}
          <div
            className="prose prose-lg dark:prose-invert wrap-break-word [&_pre]:overflow-x-auto [&_table]:block [&_table]:overflow-x-auto [&_table]:max-w-full"
            dangerouslySetInnerHTML={{
              __html: renderedContent,
            }}
          />
        </div>
      </Container>
    </Section>
  );
}
