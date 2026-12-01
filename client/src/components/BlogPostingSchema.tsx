import { pageByPath, siteUrl } from "@shared/pages";
import { blogPath, type BlogPost } from "@/lib/blog";

const solodac = { "@type": "Organization", name: "SoloDac", url: `${siteUrl}/` };

/**
 * The post as schema.org BlogPosting data, so search engines and AI crawlers can read who wrote it
 * and when. Author and publisher are SoloDac as an organisation. It is data, not a script: nothing runs.
 */
export default function BlogPostingSchema({ post }: { post: BlogPost }) {
  const path = blogPath(post.slug);
  const url = `${siteUrl}${path}`;
  const meta = pageByPath(path);
  const data = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.headline,
    description: meta?.description ?? post.summary,
    image: `${siteUrl}${meta?.image ?? "/og.png"}`,
    datePublished: post.published,
    dateModified: post.updated,
    inLanguage: "en",
    url,
    mainEntityOfPage: { "@type": "WebPage", "@id": url },
    author: solodac,
    publisher: solodac,
  };
  // "<" is escaped so no text can ever close the tag.
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }} />;
}
