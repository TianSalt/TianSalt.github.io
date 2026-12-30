import { execFileSync } from "node:child_process";
import { createContentLoader } from "vitepress";

function updatedAt(file, override) {
  if (override === false) return null;
  if (typeof override === "number") return override;

  // VitePress uses the author date. New files have no Git history yet.
  const seconds = execFileSync("git", ["log", "-1", "--format=%at", "--", file], {
    encoding: "utf8",
  }).trim();
  return seconds ? Number(seconds) * 1000 : null;
}

export default createContentLoader("*/{posts,articles}/*.md", {
  includeSrc: true,
  transform(pages) {
    return pages
      .filter(({ url }) => !url.endsWith("/"))
      .map(({ url, src, frontmatter }) => {
        const path = url.slice(1);
        return {
          url,
          section: path.slice(0, path.lastIndexOf("/")),
          title: frontmatter.title || src.match(/^# +(.+)$/m)?.[1] || path,
          description: frontmatter.description,
          updated: updatedAt(path + ".md", frontmatter.lastUpdated),
        };
      })
      .sort((a, b) => b.updated - a.updated || a.url.localeCompare(b.url));
  },
});
