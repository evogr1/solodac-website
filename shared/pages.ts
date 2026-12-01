// Every public page, with what search engines and link previews should show for it.
// Used by the app (document title and canonical link) and by scripts/prerender-meta.ts,
// which writes one HTML file per page so the right preview shows before any JavaScript runs.

export const siteUrl = "https://solodac.com";

export type PageMeta = {
  path: string;
  title: string;
  description: string;
  /** Path of the 1200x630 preview image in client/public. */
  image: string;
  /** Alt text for the preview image. Defaults to the title. */
  imageAlt?: string;
  /** Open Graph type. Defaults to "website". */
  ogType?: "website" | "article";
};

export const pages: PageMeta[] = [
  {
    path: "/",
    title: "YouTube & Instagram Growth Agency | India & Global | SoloDac",
    description: "We grow YouTube channels, Instagram pages, newsletters and founder brands for clients in India and abroad. We run our own pages every day.",
    image: "/og.png",
  },
  {
    path: "/work",
    title: "YouTube & Instagram Pages We Built and Run | SoloDac",
    description: "Successful Arcs, Archive of CEOs, Krefion, Lucre, Indian Pragati and Bourse India. Pages SoloDac built and still runs, with their followers and their million-view reels.",
    image: "/og.png",
  },
  {
    path: "/services",
    title: "YouTube, Reels & Personal Branding Services | SoloDac",
    description: "YouTube channels, Instagram pages, newsletters, editing, personal branding, partnerships, brand identity and websites. Everything a page needs, from one team.",
    image: "/og.png",
  },
  {
    path: "/network",
    title: "Our pages | SoloDac",
    description: "Successful Arcs, Archive of CEOs, Krefion, Indian Pragati, Bourse India and Lucre. The pages SoloDac puts its name on, and how brands can reach their audiences.",
    image: "/og.png",
  },
  {
    path: "/katran",
    title: "Katran by SoloDac | The editor our own pages use every day",
    description: "Katran finds ideas that work in your niche, makes reels in your style and posts them to Instagram and YouTube Shorts. Our own pages use it every day. Free pilot for creators.",
    image: "/og.png",
  },
  {
    path: "/about",
    title: "About | SoloDac",
    description: "SoloDac is a media company that grows pages, channels and brands. Corporate office in Indore, regional offices in Chandigarh and Noida. We're hiring.",
    image: "/og.png",
  },
  {
    path: "/contact",
    title: "Book a YouTube & Instagram Growth Call | SoloDac",
    description: "Tell us about your page, channel or brand. We reply within one working day with a time for a call.",
    image: "/og.png",
  },
  {
    path: "/blog",
    title: "Blog: YouTube and Instagram Growth Guides | SoloDac",
    description: "Plain guides from SoloDac on growing YouTube channels and Instagram pages, and on hiring help to do it.",
    image: "/og.png",
  },
  {
    path: "/blog/how-to-choose-a-youtube-growth-agency",
    title: "How to Choose a YouTube Growth Agency: 7 Checks | SoloDac",
    description: "Seven checks before you hire a YouTube growth agency: how it gets views, channel access, proof of work, reporting, who owns what and how to exit.",
    image: "/og/how-to-choose-a-youtube-growth-agency.png",
    imageAlt: "Text card reading How to choose a YouTube growth agency, 7 checks before you sign",
    ogType: "article",
  },
  { path: "/privacy", title: "Privacy policy | SoloDac", description: "How SoloDac collects, uses and protects your personal information when you use solodac.com, hire us or join the Katran waitlist.", image: "/og.png" },
  { path: "/terms", title: "Terms of service | SoloDac", description: "The terms for using solodac.com, hiring SoloDac for services and using Katran, our editing software.", image: "/og.png" },
  { path: "/refunds", title: "Refunds and cancellation | SoloDac", description: "SoloDac's refund and cancellation policy for monthly services and for Katran, including how to ask for a refund.", image: "/og.png" },
];

export const pageByPath = (path: string) => pages.find((page) => page.path === path);
