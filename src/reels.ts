// The pictures are in public/img/. Use made-up records only, and never show which AI model is used.
interface Screen {
  file: string;
  /** Taken in the phone app, so it is tall and gets a phone's frame. */
  phone?: boolean;
  /** What a small screen shows, where the whole picture would be too small to read. */
  small?: 'right side' | { file: string };
  caption: string;
  alt: string;
}

export interface Reel {
  label: string;
  /** A website screen with a phone over its right edge. */
  first: {
    website: { file: string; alt: string };
    phone: { file: string; alt: string };
    caption: string;
  };
  screens: Screen[];
}

// After the first slide, both follow the order that people meet the screens in.
export const educationReel: Reel = {
  label: 'Screens from COREdi Education',
  first: {
    website: {
      file: 'class-report',
      alt: 'A class report with a 68% average, the spread of scores, and the lowest question and topic.',
    },
    phone: {
      file: 'teacher-review',
      alt: "The phone app showing an answer sheet, a suggested mark of 8 out of 10, and a space for the teacher's mark.",
    },
    caption: 'Accept or change each suggested mark, then see how the whole class did.',
  },
  screens: [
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
  ],
};

export const businessReel: Reel = {
  label: 'Screens from COREdi Business',
  first: {
    website: {
      file: 'business-answer',
      alt: 'An answer saying that the Swamp side field gave the most maize, 197 bags, above a photo of the harvest book with the lines used marked in yellow.',
    },
    phone: {
      file: 'business-excel',
      alt: 'A phone showing that weeding cost UGX 250,000 in March, with three rows of an Excel sheet marked.',
    },
    caption: 'Ask a question, and see the lines each answer came from, on paper or in Excel.',
  },
  screens: [
    {
      file: 'business-home',
      phone: true,
      caption: 'Take photos, or add Excel and PDF files.',
      alt: 'The phone home screen with a Take photos button above four books: sales, milk, harvest and wages.',
    },
    {
      file: 'business-sorted',
      small: { file: 'business-sorted-phone' },
      caption: 'Send a mixed pile, and COREdi sorts it into books.',
      alt: 'Six pages and three Excel sheets sorted into daily sales, milk, harvest and wages.',
    },
    {
      file: 'business-columns',
      phone: true,
      caption: 'Confirm what each new book records.',
      alt: 'A photo of a harvest book above its name and the columns that COREdi found.',
    },
    {
      file: 'business-check',
      phone: true,
      caption: 'Fix the lines that do not add up.',
      alt: 'A milk record line where 9 and 7 make 16 but the book says 18, with a field to correct it.',
    },
    {
      file: 'business-compare',
      small: { file: 'business-compare-phone' },
      caption: 'Put different books side by side.',
      alt: 'A table with the maize, beans and wages of three fields, taken from the harvest book and the wages sheet.',
    },
  ],
};
