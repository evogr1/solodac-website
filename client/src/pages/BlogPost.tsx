import { Link } from "wouter";
import BlogPostingSchema from "@/components/BlogPostingSchema";
import Layout from "@/components/Layout";
import Reveal from "@/components/Reveal";
import { CtaBand } from "@/components/site";
import { formatDate, postBySlug } from "@/lib/blog";
import NotFound from "./NotFound";

export default function BlogPost({ slug }: { slug: string }) {
  const post = postBySlug(slug);
  if (!post) return <NotFound />;

  return (
    <Layout>
      <BlogPostingSchema post={post} />
      <article className="container pb-10 pt-32 sm:pt-40">
        <div className="mx-auto max-w-3xl">
          <Reveal>
            <h1 className="font-display text-[clamp(2.5rem,6vw,4.5rem)] leading-[0.95] tracking-[-0.03em]">{post.headline}</h1>
            <div className="mt-5 text-[14px] text-paper/55">
              By SoloDac in the{" "}
              <Link href="/blog" className="underline underline-offset-[3px] hover:text-paper">
                blog
              </Link>{" "}
              · <time dateTime={post.published}>{formatDate(post.published)}</time>
              {post.updated !== post.published && (
                <>
                  {" "}· Updated <time dateTime={post.updated}>{formatDate(post.updated)}</time>
                </>
              )}
            </div>
          </Reveal>
          <div className="prose-article mt-10 max-w-[68ch]">{post.body}</div>
        </div>
      </article>

      <CtaBand title="Ask us the seven questions." body="Book a call and put these checks to us. We reply within one working day." />
    </Layout>
  );
}
