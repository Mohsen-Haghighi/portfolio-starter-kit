import Link from "next/link";
import { getBlogPosts } from "app/blog/utils";

export function BlogPosts() {
  const allBlogs = getBlogPosts();

  return (
    <div className="space-y-4">
      {allBlogs.map((post) => (
        <Link key={post.slug} href={`/blog/${post.slug}`}>
          <div className="border-b pb-4">
            <h2 className="text-xl font-semibold">{post.title}</h2>

            <p className="text-sm text-neutral-600 dark:text-neutral-400">
              {post.publishedAt}
            </p>

            <p className="mt-1 text-neutral-700 dark:text-neutral-300">
              {post.summary}
            </p>
          </div>
        </Link>
      ))}
    </div>
  );
}
