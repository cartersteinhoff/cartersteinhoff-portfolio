import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { createPageMetadata } from "@/lib/seo";
import styles from "./about.module.css";

const description =
  "How Carter Steinhoff went from COBOL on an American Express mainframe to running an independent product design and full-stack development practice in Phoenix.";

/* No `image` — the route's own opengraph-image.tsx supplies the card. */
export const metadata = createPageMetadata({
  title: "About",
  description,
  path: "/about",
});

type Layer = {
  readonly year: string;
  readonly place: string;
  readonly title: string;
  readonly story: ReactNode;
};

/* Newest first, the way ground is laid down: the page digs from today to
 * the mainframe everything else rests on. */
const layers: readonly Layer[] = [
  {
    year: "2026",
    place: "Phoenix, Arizona",
    title: "Why the range matters.",
    story: (
      <>
        <p>
          Today I am the product manager and full-stack developer at LOCAL City Places. I still
          teach at Nucamp, I am a partner at Validated Web Studio, and I take on freelance product
          and platform work.
        </p>
        <p>
          The odd shape of this path is the useful part. COBOL taught me to respect systems I did
          not write. WordPress taught me what editors and content teams actually need. Agency work
          taught me to scope and finish. Teaching taught me to explain. Running a studio taught me
          to own the whole outcome.
        </p>
        <p>
          It means I can sit with a design decision and an infrastructure decision in the same
          afternoon and understand what each one costs the other. That is the work I want: complete
          products, designed and built by the same person, taken all the way into production.
        </p>
      </>
    ),
  },
  {
    year: "2023",
    place: "Validated Web Studio, 2023–2024 and 2026–present",
    title: "A student, and a partner.",
    story: (
      <>
        <p>
          One of my Nucamp students wanted to try freelancing for real. So we built something
          together: a studio making websites for the life sciences sector, the two of us working
          through the parts no curriculum covers: pricing, scoping, saying no, security and
          compliance, and putting your name on something a client depends on.
        </p>
        <p>
          I co-owned it for a little over a year, and came back as a partner in November 2026.
          Running a studio with someone you taught is a strange and clarifying experience. Every
          shortcut you ever demonstrated comes back to you as a question.
        </p>
      </>
    ),
  },
  {
    year: "2020",
    place: "Nucamp, 2020–present",
    title: "The other side of the classroom.",
    story: (
      <>
        <p>
          In 2020 I ended up back at a bootcamp, this time teaching. I have been an instructor at
          Nucamp ever since, running a weekly workshop in React, React Native, DevOps, and
          cybersecurity for people making the same career change I had made a few years earlier.
        </p>
        <p>
          Teaching changed how I work more than any job before it. You cannot hand-wave in front of
          a class. If you cannot explain why one approach beats another in plain language, you do
          not understand it well enough yet, and a room full of students will find the hole in your
          reasoning before you do. That pressure is why I still write things down the way I do:
          clear tradeoffs, documented decisions, and a handoff someone else can actually pick up.
        </p>
      </>
    ),
  },
  {
    year: "2019",
    place: "Upwork",
    title: "Working for myself.",
    story: (
      <>
        <p>
          In 2019 I started freelancing, mostly through Upwork. It began as a way to keep building
          on my own terms and became the thing I was actually suited to: talking directly to the
          person who needs the work, scoping it honestly, and owning the outcome instead of a
          ticket.
        </p>
      </>
    ),
  },
  {
    year: "2017",
    place: "Starting over, 2017–2019",
    title: "Back to being a student.",
    story: (
      <>
        <p>
          I enrolled in a web development bootcamp. Going back to a classroom after having had the
          job is a particular kind of humbling, but it was the right call. I had learned the web
          through one CMS; I needed the modern JavaScript foundation underneath it: the languages,
          the frameworks, and the habits that would let me build something from nothing rather than
          only maintain what already existed.
        </p>
        <p>
          From there I went to work at a friend&rsquo;s digital marketing agency. Agency work is a
          fast teacher. You see a lot of sites, a lot of clients, and a lot of deadlines, and you
          find out quickly which of your opinions survive contact with a real budget.
        </p>
      </>
    ),
  },
  {
    year: "2016",
    place: "Passport Health, 2016–2017",
    title: "Finding the web.",
    story: (
      <>
        <p>
          I joined Passport Health as a front-end developer, working in WordPress. I built page
          templates used across 250 clinics and the central site, and picked up the unglamorous half
          of the job along the way: content models, local and organic SEO, analytics, and the small
          daily negotiation between what a design wants and what a CMS will comfortably do. I liked
          it immediately, and I learned the publishing side of the web the way you only can by
          maintaining a real site.
        </p>
      </>
    ),
  },
  {
    year: "2015",
    place: "American Express",
    title: "Bedrock.",
    story: (
      <>
        <p>
          I did not start on the web. I started on a mainframe, writing COBOL as an intern at
          American Express.
        </p>
        <p>
          Eight weeks of dedicated mainframe training, then four months on a team writing COBOL for
          high-volume transaction programs. It was not glamorous, and that turned out to be the
          point. Mainframe code runs the parts of a business that cannot be down, on systems that
          were old before I got there and will outlive anything I have written since. You learn to
          read code you did not write, change it carefully, and respect the blast radius of a
          mistake. I still think about software that way. They offered me a job as a junior
          mainframe engineer when it ended. I took a position elsewhere.
        </p>
      </>
    ),
  },
];

export default function AboutPage() {
  return (
    <main>
      <section className={styles.hero} aria-labelledby="about-title">
        <Image
          src="/images/studio-hero-v3.webp"
          alt="Carter Steinhoff at a desk with two monitors, city lights and mountains behind"
          fill
          preload
          sizes="(max-width: 767px) 180vw, 100vw"
          className={styles.portrait}
        />
        <div className={`shell ${styles.heroCopy}`}>
          <h1 id="about-title" className="display-1">
            From mainframes to modern products.
          </h1>
          <p className="lead">
            Ten years from COBOL on an American Express mainframe to designing and building complete
            products, by way of a clinic network, a classroom, and a studio. Today is at the top.
            The mainframe is at the bottom.
          </p>
        </div>
      </section>

      <ol className={styles.layers} aria-label="Background, newest first">
        {layers.map((layer) => (
          <li className={styles.layer} key={layer.year}>
            <div className={`shell ${styles.layerGrid}`}>
              <p className={styles.year}>{layer.year}</p>
              <div className={styles.story}>
                <h2 className="display-3">{layer.title}</h2>
                <p className={`narrow ${styles.place}`}>{layer.place}</p>
                {layer.story}
              </div>
            </div>
          </li>
        ))}
      </ol>

      <section className={styles.closing} aria-labelledby="about-cta-title">
        <div className={`shell ${styles.closingInner}`}>
          <h2 id="about-cta-title" className="display-2">
            Tell me what you’re making.
          </h2>
          <Link className="button" href="/contact">
            Start a conversation
          </Link>
        </div>
      </section>
    </main>
  );
}
