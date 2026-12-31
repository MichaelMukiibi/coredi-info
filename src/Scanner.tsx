import { Building2, Check, FlaskConical, GraduationCap, Mail, Map, School } from 'lucide-react';
import { businessEmail } from './site';

const large = [
  'Designed for a pile of loose sheets, not one page at a time',
  'Designed to scan both sides of a sheet in one pass',
  'Sized for foolscap as well as A4',
];
const mini = [
  'A folding stand with its own lights, and your phone as the camera',
  'Made for scripts that are still stapled',
  'Hold a hand over the sensor to take each photo',
];

// Page counts are rough sizes to help a school find its row, not limits. Prices go in the quote.
const plans = [
  {
    icon: FlaskConical,
    name: 'Pilot',
    who: 'One department, to see how it goes',
    pages: 'About 8,400',
    scanner: 'ScanUp Mini',
  },
  {
    icon: GraduationCap,
    name: 'Exam classes',
    who: 'Candidate classes, or end of term exams only',
    pages: 'About 40,000',
    scanner: 'ScanUp Mini, or ScanUp Large with an annual subscription',
  },
  {
    icon: School,
    name: 'Whole school',
    who: 'Every class, with topic tests during the term',
    pages: 'About 113,000',
    scanner: 'One ScanUp Large',
  },
  {
    icon: Building2,
    name: 'Large school',
    who: 'Many streams, long scripts or frequent tests',
    pages: '336,000 or more',
    scanner: 'Two or more ScanUp Large',
  },
  {
    icon: Map,
    name: 'District',
    who: 'Schools that sit the same mock exams',
    pages: 'About 210,000 together',
    scanner: 'ScanUp Large, shared between the schools',
  },
];

const Points = ({ of }: { of: string[] }) => (
  <ul>
    {of.map((p) => (
      <li key={p}>
        <Check size={18} aria-hidden /> {p}
      </li>
    ))}
  </ul>
);

/** The scanners and the plans they come with. Part of the Education section. */
export function Scanner() {
  return (
    <>
      <div className="scanup" id="scanner">
        <div className="lead">
          <h3>COREdi ScanUp, for schools with piles of scripts</h3>
          <p>
            You can start with just a phone. For bigger piles, every plan below comes with a ScanUp
            scanner. Scanners are leased, so there is none to buy.
          </p>
        </div>
        <div className="models">
          <article>
            <div className="shot">
              <img
                src="/img/scanup-large.jpg"
                width="1920"
                height="1080"
                loading="lazy"
                alt="ScanUp Large, a sheet feeder with a pile of paper standing in it and a scanned sheet lying in front."
              />
            </div>
            <h4>ScanUp Large</h4>
            <p className="free">
              <mark>Zero upfront cost.</mark> ScanUp Large is part of the package when you take an
              annual subscription.
            </p>
            <Points of={large} />
          </article>
          <article>
            <div className="shot">
              <img
                src="/img/scanup-mini.jpg"
                width="1920"
                height="1080"
                loading="lazy"
                alt="ScanUp Mini, a stand holding a phone above an open script, with a hand over its sensor."
              />
            </div>
            <h4>ScanUp Mini</h4>
            <p className="free">For a department or a few classes.</p>
            <Points of={mini} />
          </article>
        </div>
        <p className="note">The scanner pictures are 3D illustrations.</p>
      </div>

      <div className="plans" id="plans">
        <h3>Find the plan for your school</h3>
        <table>
          <thead>
            <tr>
              <th scope="col">Plan</th>
              <th scope="col">Pages a term</th>
              <th scope="col">Scanner included</th>
            </tr>
          </thead>
          <tbody>
            {plans.map(({ icon: Icon, name, who, pages, scanner }) => (
              <tr key={name}>
                <th scope="row">
                  <div>
                    <span className="mark">
                      <Icon size={20} aria-hidden />
                    </span>
                    <span>
                      {name}
                      <small>{who}</small>
                    </span>
                  </div>
                </th>
                <td data-label="Pages a term">{pages}</td>
                <td data-label="Scanner included">{scanner}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <div className="contact">
          <p>
            Tell us how many learners you have and how often they sit tests. Your quote will set out
            the price, the scanner and its delivery date.
          </p>
          <a
            className="btn solid"
            href={`mailto:${businessEmail}?subject=COREdi%20Education%20quote`}
          >
            <Mail size={18} aria-hidden /> Ask for a quote
          </a>
        </div>
      </div>
    </>
  );
}
