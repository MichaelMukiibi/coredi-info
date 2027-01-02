import type { ReactNode } from 'react';
import { ArrowRight, BookOpen, Check, Mail } from 'lucide-react';
import { RecordBook } from './RecordBook';
import { Scanner } from './Scanner';
import { Screens } from './Screens';
import { businessReel, educationReel } from './reels';
import { appUrl, businessEmail, company, copyrightYears } from './site';

const education = [
  [
    'Scan with a phone',
    'Photograph handwritten scripts, or upload photos and PDFs on the website.',
  ],
  [
    'Marks are suggested',
    'COREdi reads each answer and proposes a mark against your marking guide.',
  ],
  [
    'The teacher decides',
    'Every mark can be changed, and nothing is published until it is approved.',
  ],
  [
    'See what to teach next',
    'Find the questions and topics a class struggled with, and who needs help.',
  ],
];

const businesses = [
  {
    name: 'A farm',
    papers: ['Harvest books', 'Spray and fertiliser notes', 'Wage sheets', 'Fuel receipts'],
    questions: [
      'What did each field cost us, and what did it give back?',
      'Which seasons were worst, and what was different?',
      'How much do we spend on labour at harvest?',
    ],
  },
  {
    name: 'A phone sales and repair shop',
    papers: ['Sales books', 'Repair job cards', 'Supplier invoices', 'Receipt books'],
    questions: [
      'Which models sell fastest?',
      'Do repairs or sales bring in more?',
      'Which customers have come back, and for what?',
    ],
  },
];

function Logo() {
  return (
    <span className="logo">
      <span className="mark">
        <BookOpen size={20} aria-hidden />
      </span>
      <span>
        CORE<span className="di">di</span>
      </span>
    </span>
  );
}

function Header() {
  return (
    <header className="top band">
      <a href="/#top" aria-label="COREdi, back to the top">
        <Logo />
      </a>
      <nav aria-label="Main">
        <a href="/#how">How it works</a>
        <a href="/#education">Education</a>
        <a href="/#plans">Plans</a>
        <a href="/#business">Business</a>
      </nav>
      <a className="sign-in" href={appUrl}>
        Sign in
      </a>
    </header>
  );
}

function Hero() {
  return (
    <section className="hero band">
      <div className="pitch">
        <h1>Your records already know the answers. COREdi reads them.</h1>
        <p>
          COREdi turns handwritten pages into records you can search and learn from, so nobody has
          to type them in. Schools can scan exam scripts today, check the suggested marks and see
          what to teach next.
        </p>
        <div className="actions">
          <a className="btn bright" href={appUrl}>
            Try COREdi Education
          </a>
          <a className="btn line" href="#contact">
            Bring us your records
          </a>
        </div>
      </div>
      <figure className="work">
        <img
          src="/img/class-report.webp"
          width="1600"
          height="1103"
          fetchPriority="high"
          alt="A class report in COREdi Education, with a 68% average, the spread of scores, and the lowest question and topic."
        />
        <img
          src="/img/scan-page.webp"
          width="600"
          height="1298"
          fetchPriority="high"
          alt="The phone app outlining the four edges of a handwritten answer sheet."
        />
        <figcaption className="note">
          COREdi Education: from a handwritten script to a class report. The records are made up.
        </figcaption>
      </figure>
    </section>
  );
}

function Problem() {
  return (
    <section className="problem band">
      <div className="lead">
        <h2>Years of work, written down in different places</h2>
        <p>
          Typing it all into a spreadsheet takes weeks, and nobody has time to log every day. So the
          books stay on the shelf, and decisions get made from memory.
        </p>
      </div>
      <ul className="papers">
        <li>
          <div className="thing cover" aria-hidden>
            <span>
              Sales
              <br />
              2021 to 2023
            </span>
          </div>
          Record books
        </li>
        <li>
          <div className="thing receipt" aria-hidden>
            <b>Cash sale</b>
            <i>Charger</i>
            <i>25,000</i>
            <i>Screen</i>
            <i>130,000</i>
            <b>Total</b>
            <i>155,000</i>
          </div>
          Receipts and invoices
        </li>
        <li>
          <div className="thing sheet" aria-hidden>
            {['', 'A', 'B', 'C', 1, 'Jan', 410, '', 2, 'Feb', '', '', 3, 'Mar', '??', '', 4].map(
              (cell, i) => (
                <span key={i}>{cell}</span>
              ),
            )}
            {Array.from({ length: 11 }, (_, i) => (
              <span key={'empty' + i} />
            ))}
          </div>
          Half-finished spreadsheets
        </li>
        <li>
          <div className="thing script" aria-hidden>
            <span>1. Plants use light,</span>
            <span>water and carbon</span>
            <span>dioxide to make</span>
            <span>sugar and oxygen.</span>
            <span>2. Chlorophyll</span>
            <span>takes in the light.</span>
          </div>
          Exam scripts
        </li>
      </ul>
    </section>
  );
}

function How() {
  return (
    <section className="how band" id="how">
      <div className="lead">
        <h2>From a page to an answer</h2>
        <p>
          Both products work this way, whether the page is an exam script or a sales book. This
          made-up line is from a repair shop.
        </p>
      </div>
      <ol className="steps">
        <li>
          <div className="frame scan">
            <span className="hand">14/3 Tecno screen 130,000</span>
          </div>
          <h3>Scan it</h3>
          <p>Take a photo of the page with a phone.</p>
        </li>
        <li>
          <dl className="frame">
            <dt>Date</dt>
            <dd>14 March</dd>
            <dt>Job</dt>
            <dd>Tecno screen</dd>
            <dt>Paid</dt>
            <dd>
              <mark>180,000?</mark>
            </dd>
          </dl>
          <h3>COREdi reads it</h3>
          <p>Handwriting becomes fields, and anything doubtful is pointed out.</p>
        </li>
        <li>
          <dl className="frame">
            <dt>Date</dt>
            <dd>14 March</dd>
            <dt>Job</dt>
            <dd>Tecno screen</dd>
            <dt>Paid</dt>
            <dd className="fixed">
              130,000 <Check size={17} aria-label="corrected" />
            </dd>
          </dl>
          <h3>You check it</h3>
          <p>Compare it with the page and fix what was misread.</p>
        </li>
        <li>
          <div className="frame reply">
            <span>How many screens did we fix in March?</span>
            <strong>23 screens</strong>
          </div>
          <h3>You get answers</h3>
          <p>Ask about one day or five years, and go back to the page behind it.</p>
        </li>
      </ol>
    </section>
  );
}

function Education() {
  return (
    <section className="education band" id="education">
      <div className="lead">
        <p className="status">Website and phone app working today</p>
        <h2>COREdi Education</h2>
        <p>
          For schools and home study groups. Mark a pile of handwritten scripts faster, then see how
          each class and learner is really doing.
        </p>
      </div>
      <Screens {...educationReel} />
      <p className="note">Screens from the COREdi website and phone app, with demo data.</p>
      <ul className="abilities">
        {education.map(([title, text]) => (
          <li key={title}>
            <h3>{title}</h3>
            <p>{text}</p>
          </li>
        ))}
      </ul>
      <a className="btn solid" href={appUrl}>
        Try COREdi Education <ArrowRight size={18} aria-hidden />
      </a>
      <Scanner />
    </section>
  );
}

function Business() {
  return (
    <section className="business band" id="business">
      <div className="lead">
        <p className="status">Early pilots</p>
        <h2>COREdi Business</h2>
        <p>
          For businesses whose history is in books, receipts and scattered Excel sheets. The first
          version is built, and now we want to try it on real handwriting. A pilot starts with the
          books you already have, before anyone is asked to change how they work.
        </p>
      </div>
      <RecordBook />
      <Screens {...businessReel} />
      <p className="note">
        Screens from the first version of COREdi Business, with made-up records.
      </p>
      <div className="examples">
        {businesses.map((b) => (
          <article key={b.name}>
            <h3>{b.name}</h3>
            <h4>On paper now</h4>
            <ul className="tags">
              {b.papers.map((p) => (
                <li key={p}>{p}</li>
              ))}
            </ul>
            <h4>What the owner could ask</h4>
            <ul className="asks">
              {b.questions.map((q) => (
                <li key={q}>{q}</li>
              ))}
            </ul>
          </article>
        ))}
      </div>
      <div className="contact" id="contact">
        <div>
          <h3>Bring us your records</h3>
          <p>
            Tell us what you keep, how many years it goes back, and the one question you wish you
            could answer.
          </p>
        </div>
        <a className="btn solid" href={`mailto:${businessEmail}?subject=COREdi%20Business`}>
          <Mail size={18} aria-hidden /> {businessEmail}
        </a>
      </div>
    </section>
  );
}

/** The header and footer around every page. */
export function Layout({ children }: { children: ReactNode }) {
  return (
    <div id="top">
      <Header />
      <main>{children}</main>
      <footer className="foot band">
        <Logo />
        <p>Paper records, read and put to use.</p>
        <nav aria-label="Footer">
          <a href={appUrl}>COREdi Education</a>
          <a href="/#business">COREdi Business</a>
          <a href="/privacy">Privacy Policy</a>
          <a href="/terms">Terms of Use</a>
        </nav>
        <small>
          © {copyrightYears} {company}. All rights reserved.
        </small>
      </footer>
    </div>
  );
}

export const NotFound = () => (
  <section className="lost band">
    <div className="pitch">
      <h1>We can’t find that page</h1>
      <p>The address may have a typing mistake, or the page may have moved.</p>
      <div className="actions">
        <a className="btn bright" href="/">
          Go to the home page
        </a>
        <a className="btn line" href={appUrl}>
          Open COREdi Education
        </a>
      </div>
      <p>
        Did a link bring you here? Tell us at{' '}
        <a href={`mailto:${businessEmail}?subject=Broken%20link`}>{businessEmail}</a>.
      </p>
    </div>
    <div className="sheet" aria-hidden>
      <p className="asks-for">1. Where is the page you asked for?</p>
      <p>It was here,</p>
      <p>I am almost sure.</p>
      <p className="crossed">Next to the harvest book?</p>
      <p>&nbsp;</p>
      <span className="score">0/1</span>
    </div>
  </section>
);

export function App() {
  return (
    <Layout>
      <Hero />
      <Problem />
      <How />
      <Education />
      <Business />
    </Layout>
  );
}
