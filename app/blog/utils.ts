import fs from "fs";
import path from "path";

export type Metadata = {
  title: string;
  publishedAt: string;
  summary: string;
  image?: string;
};

function parseFrontmatter(fileContent: string) {
  const frontmatterRegex = /---\s*([\s\S]*?)\s*---/;
  const match = frontmatterRegex.exec(fileContent);

  if (!match) {
    throw new Error("Frontmatter not found in MDX file.");
  }

  const frontMatterBlock = match[1];
  const content = fileContent.replace(frontmatterRegex, "").trim();

  const frontMatterLines = frontMatterBlock.trim().split("\n");
  const metadata: Partial<Metadata> = {};

  frontMatterLines.forEach((line) => {
    const [key, ...valueArr] = line.split(":");
    const value = valueArr
      .join(":")
      .trim()
      .replace(/^["'](.*)["']$/, "$1");

    (metadata as any)[key.trim()] = value;
  });

  return {
    metadata: metadata as Metadata,
    content,
  };
}

export function getMDXFiles(dir: string): string[] {
  return fs.readdirSync(dir).filter((file) => path.extname(file) === ".mdx");
}

export function getBlogPosts() {
  const postsDir = path.join(process.cwd(), "app/blog/posts");
  const files = getMDXFiles(postsDir);

  const posts = files.map((file) => {
    const filePath = path.join(postsDir, file);
    const fileContent = fs.readFileSync(filePath, "utf8");

    const { metadata } = parseFrontmatter(fileContent);

    return {
      slug: file.replace(".mdx", ""),
      ...metadata,
    };
  });

  return posts.sort(
    (a, b) => +new Date(b.publishedAt) - +new Date(a.publishedAt)
  );
}
