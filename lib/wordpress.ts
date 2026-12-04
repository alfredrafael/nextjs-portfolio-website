// Description: WordPress API functions
// Used to fetch data from a WordPress site using the WordPress REST API
// Types are imported from `wp.d.ts`

// wordpress.ts

import querystring from "query-string";
import type {
  Post,
  Category,
  Tag,
  Page,
  Author,
  FeaturedMedia,
  PersonalMessage,
  JobTrackApplication,
  JobTrackFields,
  JobTrackStatus,
} from "./wordpress.d";

// Single source of truth for WordPress configuration
const baseUrl = process.env.WORDPRESS_URL;
const isConfigured = Boolean(baseUrl);

if (!isConfigured) {
  console.warn(
    "WORDPRESS_URL environment variable is not defined - WordPress features will be unavailable",
  );
}

class WordPressAPIError extends Error {
  constructor(
    message: string,
    public status: number,
    public endpoint: string,
  ) {
    super(message);
    this.name = "WordPressAPIError";
  }
}

// Pagination types
export interface WordPressPaginationHeaders {
  total: number;
  totalPages: number;
}

export interface WordPressResponse<T> {
  data: T;
  headers: WordPressPaginationHeaders;
}

const USER_AGENT = "Next.js WordPress Client";
const CACHE_TTL = 60; // 1 minute
const POSTS_LIST_CACHE_TTL = 15; // seconds

// Core fetch - throws on error (for functions that require data)
async function wordpressFetch<T>(
  path: string,
  query?: Record<string, any>,
  tags: string[] = ["wordpress"],
): Promise<T> {
  if (!baseUrl) {
    throw new Error("WordPress URL not configured");
  }

  const url = `${baseUrl}${path}${query ? `?${querystring.stringify(query)}` : ""}`;

  const response = await fetch(url, {
    headers: { "User-Agent": USER_AGENT },
    next: { tags, revalidate: CACHE_TTL },
  });

  if (!response.ok) {
    throw new WordPressAPIError(
      `WordPress API request failed: ${response.statusText}`,
      response.status,
      url,
    );
  }

  return response.json();
}

// Graceful fetch - returns fallback when WordPress unavailable or on error
async function wordpressFetchGraceful<T>(
  path: string,
  fallback: T,
  query?: Record<string, any>,
  tags: string[] = ["wordpress"],
): Promise<T> {
  if (!isConfigured) return fallback;

  try {
    return await wordpressFetch<T>(path, query, tags);
  } catch {
    console.warn(`WordPress fetch failed for ${path}`);
    return fallback;
  }
}

// Paginated fetch - returns response with headers
async function wordpressFetchPaginated<T>(
  path: string,
  query?: Record<string, any>,
  tags: string[] = ["wordpress"],
  revalidate = CACHE_TTL,
): Promise<WordPressResponse<T>> {
  if (!baseUrl) {
    throw new Error("WordPress URL not configured");
  }

  const url = `${baseUrl}${path}${query ? `?${querystring.stringify(query)}` : ""}`;

  const response = await fetch(url, {
    headers: { "User-Agent": USER_AGENT },
    next: { tags, revalidate },
  });

  if (!response.ok) {
    throw new WordPressAPIError(
      `WordPress API request failed: ${response.statusText}`,
      response.status,
      url,
    );
  }

  return {
    data: await response.json(),
    headers: {
      total: parseInt(response.headers.get("X-WP-Total") || "0", 10),
      totalPages: parseInt(response.headers.get("X-WP-TotalPages") || "0", 10),
    },
  };
}

// Graceful paginated fetch - returns empty response when unavailable
async function wordpressFetchPaginatedGraceful<T>(
  path: string,
  query?: Record<string, any>,
  tags: string[] = ["wordpress"],
  revalidate = CACHE_TTL,
): Promise<WordPressResponse<T[]>> {
  const emptyResponse: WordPressResponse<T[]> = {
    data: [],
    headers: { total: 0, totalPages: 0 },
  };

  if (!isConfigured) return emptyResponse;

  try {
    return await wordpressFetchPaginated<T[]>(path, query, tags, revalidate);
  } catch {
    console.warn(`WordPress paginated fetch failed for ${path}`);
    return emptyResponse;
  }
}

// Paginated posts with filter support
export async function getPostsPaginated(
  page: number = 1,
  perPage: number = 9,
  filterParams?: {
    author?: string;
    tag?: string;
    category?: string;
    search?: string;
  },
): Promise<WordPressResponse<Post[]>> {
  const query: Record<string, any> = {
    _embed: true,
    per_page: perPage,
    page,
  };

  // Build cache tags based on filters
  const cacheTags = ["wordpress", "posts", `posts-page-${page}`];

  if (filterParams?.search) {
    query.search = filterParams.search;
    cacheTags.push("posts-search");
  }
  if (filterParams?.author) {
    query.author = filterParams.author;
    cacheTags.push(`posts-author-${filterParams.author}`);
  }
  if (filterParams?.tag) {
    query.tags = filterParams.tag;
    cacheTags.push(`posts-tag-${filterParams.tag}`);
  }
  if (filterParams?.category) {
    query.categories = filterParams.category;
    cacheTags.push(`posts-category-${filterParams.category}`);
  }

  return wordpressFetchPaginatedGraceful<Post>(
    "/wp-json/wp/v2/posts",
    query,
    cacheTags,
    POSTS_LIST_CACHE_TTL,
  );
}

/**
 * Fetches recent posts (up to 100). For paginated access use getPostsPaginated().
 * For fetching ALL posts (e.g., sitemap), use getAllPostsForSitemap().
 */
export async function getRecentPosts(filterParams?: {
  author?: string;
  tag?: string;
  category?: string;
  search?: string;
}): Promise<Post[]> {
  const query: Record<string, any> = {
    _embed: true,
    per_page: 100,
  };

  if (filterParams?.search) query.search = filterParams.search;
  if (filterParams?.author) query.author = filterParams.author;
  if (filterParams?.tag) query.tags = filterParams.tag;
  if (filterParams?.category) query.categories = filterParams.category;

  return wordpressFetchGraceful<Post[]>("/wp-json/wp/v2/posts", [], query, [
    "wordpress",
    "posts",
  ]);
}

export async function getPostById(id: number): Promise<Post> {
  return wordpressFetch<Post>(`/wp-json/wp/v2/posts/${id}`);
}

export async function getPostBySlug(slug: string): Promise<Post | undefined> {
  const posts = await wordpressFetchGraceful<Post[]>(
    "/wp-json/wp/v2/posts",
    [],
    { slug },
  );
  return posts[0];
}

export async function getAllCategories(): Promise<Category[]> {
  return wordpressFetchGraceful<Category[]>(
    "/wp-json/wp/v2/categories",
    [],
    { per_page: 100 },
    ["wordpress", "categories"],
  );
}

export async function getCategoryById(id: number): Promise<Category> {
  return wordpressFetch<Category>(`/wp-json/wp/v2/categories/${id}`);
}

export async function getCategoryBySlug(slug: string): Promise<Category> {
  return wordpressFetch<Category[]>("/wp-json/wp/v2/categories", { slug }).then(
    (categories) => categories[0],
  );
}

export async function getPostsByCategory(categoryId: number): Promise<Post[]> {
  return wordpressFetch<Post[]>("/wp-json/wp/v2/posts", {
    categories: categoryId,
  });
}

export async function getPostsByTag(tagId: number): Promise<Post[]> {
  return wordpressFetch<Post[]>("/wp-json/wp/v2/posts", { tags: tagId });
}

export async function getTagsByPost(postId: number): Promise<Tag[]> {
  return wordpressFetch<Tag[]>("/wp-json/wp/v2/tags", { post: postId });
}

export async function getAllTags(): Promise<Tag[]> {
  return wordpressFetchGraceful<Tag[]>(
    "/wp-json/wp/v2/tags",
    [],
    { per_page: 100 },
    ["wordpress", "tags"],
  );
}

export async function getTagById(id: number): Promise<Tag> {
  return wordpressFetch<Tag>(`/wp-json/wp/v2/tags/${id}`);
}

export async function getTagBySlug(slug: string): Promise<Tag> {
  return wordpressFetch<Tag[]>("/wp-json/wp/v2/tags", { slug }).then(
    (tags) => tags[0],
  );
}

export async function getAllPages(): Promise<Page[]> {
  return wordpressFetchGraceful<Page[]>(
    "/wp-json/wp/v2/pages",
    [],
    { per_page: 100 },
    ["wordpress", "pages"],
  );
}

export async function getPageById(id: number): Promise<Page> {
  return wordpressFetch<Page>(`/wp-json/wp/v2/pages/${id}`);
}

export async function getPageBySlug(slug: string): Promise<Page | undefined> {
  const pages = await wordpressFetchGraceful<Page[]>(
    "/wp-json/wp/v2/pages",
    [],
    { slug },
  );
  return pages[0];
}

export async function getAllAuthors(): Promise<Author[]> {
  return wordpressFetchGraceful<Author[]>(
    "/wp-json/wp/v2/users",
    [],
    { per_page: 100 },
    ["wordpress", "authors"],
  );
}

export async function getAuthorById(id: number): Promise<Author> {
  return wordpressFetch<Author>(`/wp-json/wp/v2/users/${id}`);
}

export async function getAuthorBySlug(slug: string): Promise<Author> {
  return wordpressFetch<Author[]>("/wp-json/wp/v2/users", { slug }).then(
    (users) => users[0],
  );
}

export async function getPostsByAuthor(authorId: number): Promise<Post[]> {
  return wordpressFetch<Post[]>("/wp-json/wp/v2/posts", { author: authorId });
}

export async function getPostsByAuthorSlug(
  authorSlug: string,
): Promise<Post[]> {
  const author = await getAuthorBySlug(authorSlug);
  return wordpressFetch<Post[]>("/wp-json/wp/v2/posts", { author: author.id });
}

export async function getPostsByCategorySlug(
  categorySlug: string,
): Promise<Post[]> {
  const category = await getCategoryBySlug(categorySlug);
  return wordpressFetch<Post[]>("/wp-json/wp/v2/posts", {
    categories: category.id,
  });
}

export async function getPostsByTagSlug(tagSlug: string): Promise<Post[]> {
  const tag = await getTagBySlug(tagSlug);
  return wordpressFetch<Post[]>("/wp-json/wp/v2/posts", { tags: tag.id });
}

export async function getFeaturedMediaById(id: number): Promise<FeaturedMedia> {
  return wordpressFetch<FeaturedMedia>(`/wp-json/wp/v2/media/${id}`);
}

export async function searchCategories(query: string): Promise<Category[]> {
  return wordpressFetchGraceful<Category[]>("/wp-json/wp/v2/categories", [], {
    search: query,
    per_page: 100,
  });
}

export async function searchTags(query: string): Promise<Tag[]> {
  return wordpressFetchGraceful<Tag[]>("/wp-json/wp/v2/tags", [], {
    search: query,
    per_page: 100,
  });
}

export async function searchAuthors(query: string): Promise<Author[]> {
  return wordpressFetchGraceful<Author[]>("/wp-json/wp/v2/users", [], {
    search: query,
    per_page: 100,
  });
}

// Fetches ALL post slugs for generateStaticParams
// Returns empty array if WordPress is unavailable (allows build to succeed)
export async function getAllPostSlugs(): Promise<{ slug: string }[]> {
  if (!isConfigured) return [];

  try {
    const allSlugs: { slug: string }[] = [];
    let page = 1;
    let hasMore = true;

    while (hasMore) {
      const response = await wordpressFetchPaginated<Post[]>(
        "/wp-json/wp/v2/posts",
        { per_page: 100, page, _fields: "slug" },
      );

      allSlugs.push(...response.data.map((post) => ({ slug: post.slug })));
      hasMore = page < response.headers.totalPages;
      page++;
    }

    return allSlugs;
  } catch {
    console.warn("WordPress unavailable, skipping static generation for posts");
    return [];
  }
}

// Fetches ALL posts for sitemap generation (paginates through all pages)
// Returns slug and modified date for each post
export async function getAllPostsForSitemap(): Promise<
  { slug: string; modified: string }[]
> {
  if (!isConfigured) return [];

  try {
    const allPosts: { slug: string; modified: string }[] = [];
    let page = 1;
    let hasMore = true;

    while (hasMore) {
      const response = await wordpressFetchPaginated<Post[]>(
        "/wp-json/wp/v2/posts",
        { per_page: 100, page, _fields: "slug,modified" },
      );

      allPosts.push(
        ...response.data.map((post) => ({
          slug: post.slug,
          modified: post.modified,
        })),
      );
      hasMore = page < response.headers.totalPages;
      page++;
    }

    return allPosts;
  } catch {
    console.warn("WordPress unavailable, skipping sitemap generation");
    return [];
  }
}

// Enhanced pagination functions for specific queries
export async function getPostsByCategoryPaginated(
  categoryId: number,
  page: number = 1,
  perPage: number = 9,
): Promise<WordPressResponse<Post[]>> {
  return wordpressFetchPaginatedGraceful<Post>("/wp-json/wp/v2/posts", {
    _embed: true,
    per_page: perPage,
    page,
    categories: categoryId,
  });
}

export async function getPostsByTagPaginated(
  tagId: number,
  page: number = 1,
  perPage: number = 9,
): Promise<WordPressResponse<Post[]>> {
  return wordpressFetchPaginatedGraceful<Post>("/wp-json/wp/v2/posts", {
    _embed: true,
    per_page: perPage,
    page,
    tags: tagId,
  });
}

export async function getPostsByAuthorPaginated(
  authorId: number,
  page: number = 1,
  perPage: number = 9,
): Promise<WordPressResponse<Post[]>> {
  return wordpressFetchPaginatedGraceful<Post>("/wp-json/wp/v2/posts", {
    _embed: true,
    per_page: perPage,
    page,
    author: authorId,
  });
}

// Adding personal messages query here:
async function wordpressFetchNoStore<T>(
  path: string,
  query?: Record<string, any>,
): Promise<T> {
  if (!baseUrl) {
    throw new Error("WordPress URL not configured");
  }

  // Cache-bust because some upstream WordPress proxy layers serve stale REST responses.
  const cacheBustQuery = { ...(query ?? {}), _cb: Date.now() };
  const url = `${baseUrl}${path}?${querystring.stringify(cacheBustQuery)}`;

  const response = await fetch(url, {
    headers: { "User-Agent": USER_AGENT, "Cache-Control": "no-cache" },
    cache: "no-store",
  });

  if (!response.ok) {
    throw new WordPressAPIError(
      `WordPress API request failed: ${response.statusText}`,
      response.status,
      url,
    );
  }

  return response.json();
}

export async function getPersonalMessages(): Promise<PersonalMessage[]> {
  if (!isConfigured) return [];

  try {
    return await wordpressFetchNoStore<PersonalMessage[]>(
      "/wp-json/wp/v2/personal_message",
      { per_page: 100 },
    );
  } catch {
    console.warn("WordPress fetch failed for /wp-json/wp/v2/personal_message");
    return [];
  }
}

export async function getPersonalMessageBySlug(
  slug: string,
): Promise<PersonalMessage | undefined> {
  const messages = await wordpressFetchNoStore<PersonalMessage[]>(
    "/wp-json/wp/v2/personal_message",
    { slug },
  ).catch(() => []);

  return messages[0];
}

export type PersonalMessagePasswordValidationResponse =
  | {
      success: true;
      password_required: false;
    }
  | {
      success: true;
      password_required: true;
      access_token: string;
      expires_in: number;
    }
  | {
      success: false;
      password_required?: boolean;
      message: string;
    };

export async function validatePersonalMessagePassword(
  postId: number,
  password: string,
): Promise<{
  ok: boolean;
  status: number;
  data: PersonalMessagePasswordValidationResponse;
}> {
  if (!baseUrl) {
    throw new Error("WordPress URL not configured");
  }

  const url = `${baseUrl}/wp-json/personal-messages/v1/validate-password`;

  const response = await fetch(url, {
    method: "POST",

    headers: {
      "Content-Type": "application/json",
      "User-Agent": USER_AGENT,
      "Cache-Control": "no-cache",
    },

    body: JSON.stringify({
      post_id: postId,
      password,
    }),

    cache: "no-store",
  });

  const data =
    (await response.json()) as PersonalMessagePasswordValidationResponse;

  return {
    ok: response.ok,
    status: response.status,
    data,
  };
}

export type ProtectedPersonalMessageResponse =
  | {
      success: true;
      message: {
        id: number;
        slug: string;

        title: {
          rendered: string;
        };

        content: {
          rendered: string;
        };
      };
    }
  | {
      success: false;
      message: string;
    };

export async function getProtectedPersonalMessageContent(
  postId: number,
  accessToken: string,
): Promise<{
  ok: boolean;
  status: number;
  data: ProtectedPersonalMessageResponse;
}> {
  if (!baseUrl) {
    throw new Error("WordPress URL not configured");
  }

  const url = `${baseUrl}/wp-json/personal-messages/v1/content`;

  const response = await fetch(url, {
    method: "POST",

    headers: {
      "Content-Type": "application/json",
      "User-Agent": USER_AGENT,
      "Cache-Control": "no-cache",
    },

    body: JSON.stringify({
      post_id: postId,
      access_token: accessToken,
    }),

    cache: "no-store",
  });

  const data = (await response.json()) as ProtectedPersonalMessageResponse;

  return {
    ok: response.ok,
    status: response.status,
    data,
  };
}

// Scripts

export interface Script {
  id: number;
  slug: string;
  date: string;
  title: {
    rendered: string;
  };
  content: {
    rendered: string;
  };
  excerpt: {
    rendered: string;
  };
}

export async function getScripts(): Promise<Script[]> {
  if (!baseUrl) {
    throw new Error("WordPress URL not configured");
  }

  const scripts: Script[] = [];
  let page = 1;

  while (true) {
    const batch = await wordpressFetchNoStore<Script[]>(
      "/wp-json/wp/v2/scripts",
      {
        per_page: 100,
        page,
        status: "publish",
      },
    );

    scripts.push(...batch);

    if (batch.length < 100) {
      break;
    }
    page++;
  }
  return scripts;
}

export async function getScriptBySlug(slug: string): Promise<Script | null> {
  if (!baseUrl) {
    throw new Error("WordPress URL not configured");
  }

  const scripts = await wordpressFetchNoStore<Script[]>(
    "/wp-json/wp/v2/scripts",
    {
      slug,
      status: "publish",
    },
  );

  return scripts[0] ?? null;
}

// Job Track - Applications /////////////////////////////////////

export const jobTrackStatuses: Record<JobTrackStatus, string> = {
  wishlist: "Interested / Saved",
  preparing: "Preparing application",
  applied: "Applied",
  recruiter: "Recruiter screen",
  interview: "Interviewing",
  assessment: "Assessment",
  offer: "Offer received",
  accepted: "Accepted",
  rejected: "Rejected",
  withdrawn: "Withdrawn",
  no_response: "No response / Closed",
};

export const jobTrackFields: Array<[keyof JobTrackFields, string]> = [
  ["company", "Company"],
  ["job_url", "Job posting URL"],
  ["location", "Location / remote"],
  ["work_type", "Work arrangement"],
  ["employment_type", "Employment type"],
  ["salary", "Salary / compensation"],
  ["source", "Where you found it"],
  ["status", "Application status"],
  ["date_applied", "Date applied"],
  ["last_activity", "Last contact / activity"],
  ["follow_up", "Next follow-up"],
  ["contact_name", "Contact / recruiter name"],
  ["contact_email", "Contact email"],
  ["contact_link", "Contact LinkedIn/profile URL"],
  ["contact_method", "Outreach method"],
  ["resume_version", "Resume version"],
  ["notes", "Notes"],
  ["activity_log", "Outreach / interview activity log"],
  ["opportunity_level", "Opportunity Level"],
];

export async function getJobApplications(): Promise<JobTrackApplication[]> {
  if (!baseUrl) {
    throw new Error("WordPress URL not configured");
  }

  const username = process.env.JOB_TRACK_WP_USER;
  const applicationPassword = process.env.JOB_TRACK_WP_APP_PASSWORD;

  if (!username || !applicationPassword) {
    throw new Error("Job Track WordPress credentials are missing");
  }

  // WordPress Application Password authentication
  const credentials = Buffer.from(
    `${username}:${applicationPassword}`,
  ).toString("base64");

  const applications: JobTrackApplication[] = [];
  let page = 1;

  while (true) {
    const url = new URL("/wp-json/job-track/v1/applications", baseUrl);

    url.searchParams.set("per_page", "100");
    url.searchParams.set("page", String(page));

    const response = await fetch(url.toString(), {
      method: "GET",
      headers: {
        Authorization: `Basic ${credentials}`,
        "Content-Type": "application/json",
        "Cache-Control": "no-cache",
      },
      cache: "no-store",
    });

    if (!response.ok) {
      throw new Error(
        `Job Track API request failed: ${response.status} ${response.statusText}`,
      );
    }

    const batch: JobTrackApplication[] = await response.json();

    applications.push(...batch);

    // Stop once the server reports no further pages.
    const totalPages = Number(response.headers.get("X-WP-TotalPages") || "1");
    if (page >= totalPages || batch.length === 0) {
      break;
    }

    page++;
  }

  return applications;
}

export { WordPressAPIError };
