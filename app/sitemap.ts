import { getBlogPosts } from "app/blog/utils";

export const baseUrl =
  process.env.NEXT_PUBLIC_SITE_URL || "https://yourdomain.com";

export default function sitemap() {
  const blogs = getBlogPosts().map((post) => ({
    url: `${baseUrl}/blog/${post.slug}`,
    lastModified: post.publishedAt,
  }));

  const routes = ["", "/blog"].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date().toISOString(),
  }));

  return [...routes, ...blogs];
}
