import { MetadataRoute } from "next";
import { unindexedContentSlugs } from "@/lib/metadata";
import { getAllPostsForSitemap } from "@/lib/wordpress";
import { siteConfig } from "@/site.config";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const posts = await getAllPostsForSitemap();

  const staticUrls: MetadataRoute.Sitemap = [
    {
      url: `${siteConfig.site_domain}`,
      lastModified: new Date(),
      changeFrequency: "yearly",
      priority: 1,
    },
    {
      url: `${siteConfig.site_domain}/posts`,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 0.8,
    },
    {
      url: `${siteConfig.site_domain}/resume`,
    },
    {
      url: `${siteConfig.site_domain}/website-help`,
    },
    {
      url: `${siteConfig.site_domain}/engineering`,
    },
    {
      url: `${siteConfig.site_domain}/contact`,
    },
  ];

  const postUrls: MetadataRoute.Sitemap = posts
    .filter((post) => !unindexedContentSlugs.has(post.slug))
    .map((post) => ({
      url: `${siteConfig.site_domain}/posts/${post.slug}`,
      lastModified: new Date(post.modified),
      changeFrequency: "weekly",
      priority: 0.5,
    }));

  return [...staticUrls, ...postUrls];
}
