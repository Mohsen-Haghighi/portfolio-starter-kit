import { getBlogPosts } from "app/blog/utils";
import { baseUrl } from "app/sitemap";

export async function GET() {
  const allBlogs = getBlogPosts();

  // مرتب‌سازی بر اساس publishedAt مستقیم از خود پست
  const itemsXml = allBlogs
    .sort((a, b) => {
      if (new Date(a.publishedAt) > new Date(b.publishedAt)) return -1;
      return 1;
    })
    .map((post) => {
      const url = `${baseUrl}/blog/${post.slug}`;

      return `
        <item>
          <title><![CDATA[${post.title}]]></title>
          <link>${url}</link>
          <guid>${url}</guid>
          <description><![CDATA[${post.summary}]]></description>
          <pubDate>${new Date(post.publishedAt).toUTCString()}</pubDate>
        </item>
      `;
    })
    .join("");

  const rss = `
    <rss version="2.0">
      <channel>
        <title>My Blog</title>
        <link>${baseUrl}</link>
        <description>Blog posts</description>
        ${itemsXml}
      </channel>
    </rss>
  `.trim();

  return new Response(rss, {
    headers: {
      "Content-Type": "application/xml",
    },
  });
}
