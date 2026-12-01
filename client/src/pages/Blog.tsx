import { ArrowUpRight } from "lucide-react";
import { Link } from "wouter";
import Layout from "@/components/Layout";
import Reveal from "@/components/Reveal";
import { CtaBand, PageHero } from "@/components/site";
import { blogPath, formatDate, posts } from "@/lib/blog";

export default function Blog() {
  return (
    <Layout>
      <PageHero title="Notes on growing channels and pages." intro="Plain guides on growing YouTube channels and Instagram pages, and on hiring help to do it." />

      <section className="container pb-14 sm:pb-20">
        <ul className="grid gap-4">
          {posts.map((post, index) => (
            <li key={post.slug}>
              <Reveal delay={index * 0.06}>
                <Link href={blogPath(post.slug)} className="group block rounded-2xl bg-ink-2 p-7 transition-colors hover:bg-ink-3 sm:p-9">
                  <div className="text-[14px] text-paper/55">
                    <time dateTime={post.published}>{formatDate(post.published)}</time>
                  </div>
                  <h2 className="font-display mt-4 max-w-3xl text-[clamp(1.75rem,3.6vw,2.75rem)] leading-[1.02] tracking-[-0.03em]">{post.headline}</h2>
                  <p className="mt-4 max-w-2xl text-base leading-relaxed text-paper/65 sm:text-lg">{post.summary}</p>
                  <span className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-paper group-hover:text-signal">
                    Read the guide <ArrowUpRight size={15} />
                  </span>
                </Link>
              </Reveal>
            </li>
          ))}
        </ul>
      </section>

      <CtaBand title="Want help with your channel?" body="Tell us about your page or channel. We reply within one working day." />
    </Layout>
  );
}
