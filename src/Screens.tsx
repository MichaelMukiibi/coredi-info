import { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

interface Screen {
  file: string;
  /** Taken in the phone app, so it is tall and gets a phone's frame. */
  phone?: boolean;
  /** What a small screen shows, where the whole picture would be too small to read. */
  small?: 'right side' | { file: string };
  caption: string;
  alt: string;
}

// The first slide pairs two screens. The rest follow the order a school meets them.
const screens: Screen[] = [
  {
    file: 'question-paper',
    small: 'right side',
    caption: 'Upload the question paper, and COREdi copies out the questions and marks.',
    alt: 'A scanned physics paper beside the five questions copied from it, each with its marks.',
  },
  {
    file: 'scan-page',
    phone: true,
    caption: 'Scan answer sheets with a phone.',
    alt: 'The phone app outlining the four edges of a handwritten answer sheet.',
  },
  {
    file: 'match-learner',
    phone: true,
    caption: 'The code on the page finds the learner.',
    alt: 'The phone app matching learner code 001213 on a sheet to a name on the class list.',
  },
  {
    file: 'class-results',
    phone: true,
    caption: 'See every result in the phone app.',
    alt: 'The phone app listing learners with their marks, under a class average of 60.3%.',
  },
  {
    file: 'question-analysis',
    caption: 'Find the questions that caught people out.',
    alt: 'Five questions ranked by average mark, with details of the lowest one at 42%.',
  },
  {
    file: 'topic-progress',
    small: { file: 'topic-progress-phone' },
    caption: 'Follow each topic from one test to the next.',
    alt: 'A table of four biology topics with the class average in each of three tests.',
  },
  {
    file: 'learner-result',
    caption: 'Compare one learner with the class, question by question.',
    alt: "One learner's marks on five questions, each beside the class average.",
  },
];

export function Screens() {
  const reel = useRef<HTMLUListElement>(null);
  const [ends, setEnds] = useState({ start: true, end: false });

  /** How far each picture is from the start, or the furthest the row can scroll if that is less. */
  const stops = () => {
    const el = reel.current!;
    const slides = [...el.children] as HTMLElement[];
    const furthest = el.scrollWidth - el.clientWidth;
    return slides.map((s) => Math.min(s.offsetLeft - slides[0].offsetLeft, furthest));
  };
  const measure = () => {
    const at = reel.current!.scrollLeft;
    const start = at < 8;
    const end = at > stops().at(-1)! - 8;
    setEnds((was) => (was.start === start && was.end === end ? was : { start, end }));
  };
  useEffect(() => {
    measure();
    window.addEventListener('resize', measure);
    return () => window.removeEventListener('resize', measure);
  }, []);

  const turn = (step: 1 | -1) => {
    const el = reel.current!;
    const left =
      step > 0
        ? stops().find((x) => x > el.scrollLeft + 8)
        : stops().findLast((x) => x < el.scrollLeft - 8);
    if (left === undefined) return;
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    el.scrollTo({ left, behavior: still ? 'auto' : 'smooth' });
  };

  return (
    <div className="screens" role="group" aria-label="Screens from COREdi Education">
      <ul className="reel" ref={reel} onScroll={measure} tabIndex={0}>
        <li className="pair">
          <div>
            <img
              src="/img/class-report.webp"
              width="1600"
              height="1103"
              alt="A class report with a 68% average, the spread of scores, and the lowest question and topic."
            />
            <img
              src="/img/teacher-review.webp"
              width="600"
              height="1298"
              alt="The phone app showing an answer sheet, a suggested mark of 8 out of 10, and a space for the teacher's mark."
            />
          </div>
          <p>Accept or change each suggested mark, then see how the whole class did.</p>
        </li>
        {screens.map((s) => (
          <li key={s.file} className={s.phone ? 'phone' : undefined}>
            <picture>
              {typeof s.small === 'object' && (
                <source media="(max-width: 640px)" srcSet={`/img/${s.small.file}.webp`} />
              )}
              <img
                className={s.small === 'right side' ? 'from-right' : undefined}
                src={`/img/${s.file}.webp`}
                width={s.phone ? 600 : 1600}
                height={s.phone ? 1298 : 1103}
                loading="lazy"
                alt={s.alt}
              />
            </picture>
            <p>{s.caption}</p>
          </li>
        ))}
      </ul>
      <div className="turn">
        <button aria-label="Previous screen" disabled={ends.start} onClick={() => turn(-1)}>
          <ChevronLeft aria-hidden />
        </button>
        <button aria-label="Next screen" disabled={ends.end} onClick={() => turn(1)}>
          <ChevronRight aria-hidden />
        </button>
      </div>
    </div>
  );
}
