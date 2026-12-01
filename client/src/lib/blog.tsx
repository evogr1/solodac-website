// Blog posts. Each post's text lives here as JSX, so the build draws it into the page's own
// HTML file (scripts/prerender-meta.ts) and crawlers read it without running JavaScript.
// A new post also needs an entry in shared/pages.ts, or its address will 404.

import type { ReactNode } from "react";
import { Link } from "wouter";

export type BlogPost = {
  slug: string;
  /** The on-page headline. The search title and description live in shared/pages.ts. */
  headline: string;
  summary: string;
  /** ISO dates, YYYY-MM-DD. */
  published: string;
  updated: string;
  body: ReactNode;
};

export const blogPath = (slug: string) => `/blog/${slug}`;

/** "2026-12-01" → "1 December 2026". */
export const formatDate = (iso: string) =>
  new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });

function Table({ head, rows, caption }: { head: string[]; rows: string[][]; caption: string }) {
  return (
    <div className="table-wrap">
      <table>
        <caption className="sr-only">{caption}</caption>
        <thead>
          <tr>
            {head.map((cell) => (
              <th key={cell} scope="col">{cell}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row[0]}>
              {row.map((cell, index) => (
                <td key={head[index]} data-label={head[index]}>{cell}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

const help = {
  fakeEngagement: "https://support.google.com/youtube/answer/3399767?hl=en",
  permissions: "https://support.google.com/youtube/answer/9481328?hl=en",
  eligibility: "https://support.google.com/youtube/answer/72851?hl=en",
  changes2027: "https://support.google.com/youtube/answer/12843009?hl=en",
  expanded: "https://support.google.com/youtube/answer/13429240?hl=en",
};

const External = ({ href, children }: { href: string; children: ReactNode }) => (
  <a href={href} target="_blank" rel="noopener noreferrer">{children}</a>
);

export const posts: BlogPost[] = [
  {
    slug: "how-to-choose-a-youtube-growth-agency",
    headline: "How to choose a YouTube growth agency: 7 checks",
    summary: "Seven questions to ask before you sign: how the agency gets views, what access it needs, what it has run, who does the work, what it reports, who owns what and how you leave.",
    published: "2026-12-01",
    updated: "2026-12-01",
    body: (
      <>
        <p>
          To choose a YouTube growth agency, check seven things before you sign. Ask how it gets views, what access it needs to your channel, what it has run before, who does the work, what it reports, who owns what, and how you can end the contract.
        </p>
        <p>
          Start with the first two. YouTube says a method that breaks its rules can get your content removed or your channel taken down, even when someone you hired used it.
        </p>
        <p>SoloDac sells YouTube services, so read this knowing we have a stake. Ask us these questions too.</p>

        <div className="takeaways mt-10 rounded-2xl bg-ink-2 p-6 sm:p-8">
          <h2>Key takeaways</h2>
          <ul>
            <li>YouTube says the decisions of someone you hire to promote your channel may affect your channel.</li>
            <li>Give an agency access through channel permissions. Do not share your password.</li>
            <li>Ask for live channels the agency runs or has worked on, and what it did on each.</li>
            <li>Agree in writing who owns the channel, the files and the accounts before work starts.</li>
            <li>No agency can promise views, subscribers or a place in the YouTube Partner Program.</li>
          </ul>
        </div>

        <h2>How will the agency get views?</h2>
        <p>
          Ask for the method in plain words. YouTube's <External href={help.fakeEngagement}>fake engagement policy</External> does not allow anything that artificially increases views, likes, comments or other metrics, either through automatic systems or by serving videos to unsuspecting viewers.
        </p>
        <p>
          The same page warns that if you hire someone to promote your channel, their decisions may affect it. A method that breaks the policy may lead to content removal or a channel takedown, whether you or your hire carried it out.
        </p>
        <p>
          Walk away from any package that sells subscribers or a fixed number of views. If an agency proposes paid ads, ask to see them run in an ad account you control, with no promised subscriber count.
        </p>

        <h2>What access does it need to your channel?</h2>
        <p>
          An agency should not need your password. YouTube's <External href={help.permissions}>channel permissions</External> let you give people access to your channel without access to your Google Account. YouTube says this is safer than sharing your password or other sign-in details.
        </p>
        <p>
          If your channel still uses a Brand Account, YouTube asks you to switch to channel permissions first. Then pick the lowest role that covers the job.
        </p>
        <Table
          caption="YouTube channel permission roles an agency might ask for"
          head={["Role", "Fits an agency that", "Limits worth knowing"]}
          rows={[
            ["Viewer (Limited)", "only reads your analytics", "cannot edit anything, and cannot see revenue data"],
            ["Editor (Limited)", "uploads, edits and publishes, but should not see revenue", "same limits as Editor, and no revenue data"],
            ["Editor", "uploads, edits and publishes", "cannot manage permissions or delete published content"],
            ["Manager", "also manages permissions and deletes content", "cannot delete the channel"],
          ]}
        />
        <p>
          If an agency asks for Manager or Owner access, ask which task needs it. Do not share your account sign-in to make someone an owner. Remove access the day the contract ends.
        </p>

        <h2>What channels has the agency run?</h2>
        <p>
          Ask for links to real channels or pages, and for a clear account of what the agency did on each one. A screenshot of a graph tells you little. A live channel lets you read the titles, watch the openings and see how often it publishes.
        </p>
        <p>Also ask what did not work. Anyone who has published for long enough has examples.</p>

        <h2>Who will do the work?</h2>
        <p>
          Get names. Find out who writes, who edits, who designs thumbnails and who reads the analytics. Ask whether any of it goes to outside freelancers, and who you talk to when something is wrong.
        </p>
        <p>Then agree the turnaround time for a video and the number of revision rounds. Put both in the contract.</p>

        <h2>What will the agency report, and how often?</h2>
        <p>Choose the measures before the first upload. Tie them to what you want from the channel:</p>
        <ul>
          <li><strong>Reach:</strong> impressions and click-through rate on thumbnails.</li>
          <li><strong>Attention:</strong> average view duration and where viewers leave.</li>
          <li><strong>Growth:</strong> returning viewers and subscribers gained per video.</li>
          <li><strong>Business:</strong> enquiries, sign-ups or sales you can trace to a video.</li>
        </ul>
        <p>Record your current numbers before work starts. Without a starting point, neither side can tell what changed.</p>
        <p>If your goal is monetisation, check YouTube's current rules yourself. These are the entry thresholds YouTube lists:</p>
        <Table
          caption="YouTube Partner Program entry thresholds"
          head={["Route", "Subscribers", "Plus one of these"]}
          rows={[
            ["Ad and Premium revenue, current rules", "1,000", "4,000 qualified watch hours in the last 12 months, or 10 million qualified Shorts views in the last 90 days"],
            ["Ad and Premium revenue, new applicants from 1 February 2027", "1,000", "8,000 qualified watch hours in the last 365 days, or 20 million qualified Shorts views in the last 90 days"],
            ["Fan funding and Shopping", "500, with 3 valid public uploads in the last 90 days", "3,000 qualified watch hours in the last 12 months, or 3 million qualified Shorts views in the last 90 days"],
          ]}
        />
        <p>
          YouTube says channels already in the program are not affected by the February 2027 change, and the fan funding and Shopping thresholds are not changing. Every route has other conditions too. No agency can promise that YouTube will accept your application.
        </p>

        <h2>Who owns the channel, the files and the accounts?</h2>
        <p>
          Settle this in writing: the channel, raw footage, project files, thumbnails, scripts, music licences and any ad accounts. Ask what happens to unfinished videos if you stop.
        </p>
        <p>Check that the channel stays under an account you control. You should be able to remove the agency without asking for its help.</p>

        <h2>How do you end the contract?</h2>
        <p>
          Read the fee, what it includes, any extra charges and who pays for ad spend. Then read the notice period, the refund terms and the minimum commitment. Be careful with long lock-ins before you have seen any work. A short first term gives both sides a fair test.
        </p>

        <h2>Warning signs</h2>
        <ul>
          <li>Guaranteed views, subscribers or revenue.</li>
          <li>A request for your password.</li>
          <li>No live work you can open and inspect.</li>
          <li>Vague answers about where traffic comes from.</li>
          <li>No written terms on ownership or exit.</li>
        </ul>

        <h2>Where SoloDac fits</h2>
        <p>
          SoloDac offers YouTube channel work: niche research, scripts and voiceover, editing, thumbnails and titles, and uploads with analytics. See our <Link href="/services#youtube">services</Link>.
        </p>
        <p>
          Most of the pages on <Link href="/work">our work page</Link> are Instagram pages. For YouTube, look at <Link href="/work#lucre">Lucre</Link>, which we publish on YouTube and Instagram. To ask us about any of the seven checks, <Link href="/contact">book a call</Link>.
        </p>

        <h2>Sources</h2>
        <p>All YouTube Help pages, read on 1 December 2026:</p>
        <ul>
          <li><External href={help.fakeEngagement}>Fake engagement policy</External></li>
          <li><External href={help.permissions}>Add or remove access to your YouTube channel with channel permissions</External></li>
          <li><External href={help.eligibility}>YouTube Partner Program overview and eligibility</External></li>
          <li><External href={help.changes2027}>Changes to the YouTube Partner Program</External></li>
          <li><External href={help.expanded}>Overview of the expanded YouTube Partner Program</External></li>
        </ul>
      </>
    ),
  },
];

export const postBySlug = (slug: string) => posts.find((post) => post.slug === slug);
