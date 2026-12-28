import { useState } from 'react';

// Made-up figures. The answers below are worked out from these rows, so change them together.
const rows = [
  ['2023 A', 'Lower', 'Maize', 118],
  ['2023 A', 'Hill', 'Beans', 41],
  ['2023 B', 'Lower', 'Beans', 64],
  ['2023 B', 'Hill', 'Maize', 72],
  ['2024 A', 'Lower', 'Maize', 131],
  ['2024 A', 'Hill', 'Beans', 38],
  ['2024 B', 'Lower', 'Beans', 59],
  ['2024 B', 'Hill', 'Maize', 66],
] as const;

const questions = [
  {
    ask: 'Which field gave us the most maize?',
    answer: 'Lower field, with 249 bags',
    detail: 'Hill field gave 138 over the same two years.',
    lines: [0, 3, 4, 7],
  },
  {
    ask: 'How did beans do in 2024?',
    answer: '97 bags, down from 105',
    detail: 'Both fields gave less than the year before.',
    lines: [1, 2, 5, 6],
  },
  {
    ask: 'What did we harvest in 2023?',
    answer: '190 bags of maize, 105 of beans',
    detail: 'That covers both seasons and both fields.',
    lines: [0, 1, 2, 3],
  },
];

export function RecordBook() {
  const [chosen, setChosen] = useState(0);
  const { answer, detail, lines } = questions[chosen];
  return (
    <div className="demo">
      <div className="book">
        <table className="leaf">
          <caption>Harvest book</caption>
          <thead>
            <tr>
              <th scope="col">Season</th>
              <th scope="col">Field</th>
              <th scope="col">Crop</th>
              <th scope="col">Bags</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((row, i) => (
              <tr key={i} className={lines.includes(i) ? 'found' : undefined}>
                {row.map((cell, j) => (
                  <td key={j}>{cell}</td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="asked">
        <div className="questions" role="group" aria-label="Ask the harvest book">
          {questions.map((q, i) => (
            <button key={q.ask} aria-pressed={i === chosen} onClick={() => setChosen(i)}>
              {q.ask}
            </button>
          ))}
        </div>
        <div className="answer" aria-live="polite">
          <strong>{answer}</strong>
          <p>{detail}</p>
          <p className="source">Read from {lines.length} lines of the book</p>
        </div>
      </div>
      <p className="note">An example with made-up figures. Pick a question to try it.</p>
    </div>
  );
}
