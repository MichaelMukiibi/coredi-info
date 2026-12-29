import { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import type { Reel } from './reels';

export function Screens({ label, first, screens }: Reel) {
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
    <div className="screens" role="group" aria-label={label}>
      <ul className="reel" ref={reel} onScroll={measure} tabIndex={0}>
        <li className="pair">
          <div>
            <img
              src={`/img/${first.website.file}.webp`}
              width="1600"
              height="1103"
              loading="lazy"
              alt={first.website.alt}
            />
            <img
              src={`/img/${first.phone.file}.webp`}
              width="600"
              height="1298"
              loading="lazy"
              alt={first.phone.alt}
            />
          </div>
          <p>{first.caption}</p>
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
