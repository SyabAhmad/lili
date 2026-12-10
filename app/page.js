import WorksExplorer from "../components/WorksExplorer";
import CarryLine from "../components/CarryLine";
import ThemeToggle from "../components/ThemeToggle";
import LettersForm from "../components/LettersForm";
import Petals from "../components/Petals";
import SplashIntro from "../components/SplashIntro";
import { getAllWorks } from "../lib/works";
import { EXTRA_CARRY_LINES } from "../lib/carry";

export default function Home() {
  const works = getAllWorks();
  const carryLines = [
    ...works.filter((w) => w.type === "quote").map((w) => w.body[0]),
    ...EXTRA_CARRY_LINES,
  ];

  return (
    <>
      <header className="site-header">
        <a className="brand" href="#top" aria-label="Lili — home">
          <span className="brand-mark">L</span>
          <span className="brand-name">Lili</span>
        </a>
        <nav className="site-nav" aria-label="Primary">
          <a href="#works">Writing</a>
          <a href="#line">A Line to Carry</a>
          <a href="#about">About</a>
          <a href="#letters">Letters</a>
        </nav>
        <ThemeToggle />
      </header>

      <SplashIntro />

      <main id="top">
        {/* HERO */}
        <section className="hero">
          <Petals count={12} />
          <h1 className="hero-name">
            <span>Lili&rsquo;s</span>
            <span>Notebook</span>
          </h1>
          <p className="hero-line">
            <em>
              &ldquo;I write what the heart says quietly,
              <br />
              hoping someone, somewhere, needed to hear it.&rdquo;
            </em>
          </p>
          <p className="hero-sub">
            Poet &amp; writer — short poems, quotes, stories,
            <br />
            and novels still becoming.
          </p>
          <div className="hero-actions">
            <a className="btn btn-dark" href="#works">Read the writing</a>
            <a className="btn btn-ghost" href="#about">Meet Lili</a>
          </div>
          <p className="scroll-cue" aria-hidden="true">
            <span className="scroll-line" /> begin below
          </p>
        </section>

        {/* WORKS */}
        <section id="works" className="section works-section">
          <div className="section-head">
            <p className="section-eyebrow">The Collection</p>
            <h2>
              Selected <em>Writing</em>
            </h2>
            <p className="section-note">
              Poems, quotes and stories — gathered here, one page at a time.
              <br />
              Choose a piece to read it in full.
            </p>
          </div>
          <WorksExplorer works={works} />
        </section>

        {/* A LINE TO CARRY */}
        <section id="line" className="section line-section">
          <p className="section-eyebrow">For the walk home</p>
          <CarryLine lines={carryLines} />
        </section>

        {/* ABOUT */}
        <section id="about" className="section about-section">
          <div className="about-text">
            <p className="section-eyebrow">About the Writer</p>
            <h2>
              Lili, <em>in her own words</em>
            </h2>
            {/* Replace this bio with Lili's real one — in app/page.js */}
            <p className="dropcap">
              Lili is a poet of the quiet hours — someone who believes a short poem, honestly
              written, can hold more truth than a long speech. She writes in English: of love
              and loss, of women who endure with grace, of small moments that refuse to be
              forgotten.
            </p>
            <p>
              Here you will find her short poems and quotes, fragments of stories, and chapters
              from the novels she is shaping. Nothing rushed. Nothing loud. Just words, set
              carefully on the page — the way literature has always asked to be read.
            </p>
            <p className="signature">— with love, Lili</p>
          </div>
          <aside className="about-aside">
            <dl>
              <div>
                <dt>Writes</dt>
                <dd>Poetry · Quotes · Short stories · Novels</dd>
              </div>
              <div>
                <dt>Language</dt>
                <dd>English Literature</dd>
              </div>
              <div>
                <dt>Currently</dt>
                <dd>A novel, in progress — and poems, always</dd>
              </div>
              <div>
                <dt>Believes</dt>
                <dd>That a few true lines can change a day</dd>
              </div>
            </dl>
            <p className="aside-note">
              ✎ Lili — this panel is yours to edit:
              <br />
              your books, your city, your story.
            </p>
          </aside>
        </section>

        {/* LETTERS */}
        <section id="letters" className="section letters-section">
          <p className="section-eyebrow">Letters from Lili</p>
          <h2>
            A new piece, <em>now and then</em>
          </h2>
          <p className="section-note">
            No noise. When a poem is ready, it arrives in your inbox —
            <br />
            and nowhere else first.
          </p>
          <LettersForm />
        </section>
      </main>

      <footer className="site-footer">
        <p className="footer-mark">L</p>
        <p className="footer-line">
          <em>&ldquo;Words, kept carefully.&rdquo;</em>
        </p>
        <p className="footer-meta">Lili · Poet &amp; Writer · English Literature</p>
        <p className="footer-copy">
          © {new Date().getFullYear()} Lili. All poems and writing belong to their author.
        </p>
      </footer>
    </>
  );
}
