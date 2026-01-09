export interface Lesson {
  id: number;
  title: string;
  description: string;
  content: string;
  minWpm: number;
  minAccuracy: number;
}

export const COURSE_LESSONS: Lesson[] = [
  {
    id: 1,
    title: 'The Home Row',
    description: 'Focus on A, S, D, F, J, K, L, ;',
    content:
      'asdf jkl; asdf jkl; aa ss dd ff jj kk ll ;; dad fad sad lad flask jowls',
    minWpm: 15,
    minAccuracy: 90,
  },
  {
    id: 2,
    title: 'E and I Keys',
    description: 'Adding the middle fingers of the top row.',
    content: 'ded kik ded kik deed seed feed jedi like slide side said idea',
    minWpm: 15,
    minAccuracy: 90,
  },
  {
    id: 3,
    title: 'R and U Keys',
    description: 'Reaching up with pointer fingers.',
    content: 'frf juj frf juj fur rug run urn surfs ruts rust furs',
    minWpm: 18,
    minAccuracy: 90,
  },
  {
    id: 4,
    title: 'T and O Keys',
    description: 'Stretching pointer and ring fingers.',
    content: 'ftf lol ftf lol tot too toot root rot tort tool fool',
    minWpm: 20,
    minAccuracy: 92,
  },
  {
    id: 5,
    title: 'Capital Letters & Period',
    description: 'Using the Shift keys and period.',
    content:
      'The. Red. Fox. Eat. Tea. Hot. Pot. Top. Spot. Dot. A lot of pots.',
    minWpm: 20,
    minAccuracy: 92,
  },
  {
    id: 6,
    title: 'C and Comma',
    description: 'Reaching down.',
    content: 'dcd k,k dcd k,k ice, rice, mice, dice, cede, deck, dock, rock,',
    minWpm: 22,
    minAccuracy: 94,
  },
  {
    id: 7,
    title: 'G and H Keys',
    description: 'The center keys.',
    content: 'fghj ghgh high sigh thigh light fight sight ghost rough tough',
    minWpm: 22,
    minAccuracy: 94,
  },
  {
    id: 8,
    title: 'V and M Keys',
    description: 'Bottom row index fingers.',
    content: 'fvf jmj fvf jmj vim mom mum mud mug vug vat vet vest',
    minWpm: 25,
    minAccuracy: 95,
  },
  {
    id: 9,
    title: 'B and N Keys',
    description: 'The hardest reach.',
    content: 'fbf jnj fbf jnj bun nun bin nib ban nab bob bib bub',
    minWpm: 25,
    minAccuracy: 95,
  },
  {
    id: 10,
    title: 'W and Y Keys',
    description: 'Ring finger top row.',
    content: 'sws ly l way yay why yes wow yews paws yaws sways',
    minWpm: 28,
    minAccuracy: 95,
  },
  {
    id: 11,
    title: 'Q, P, Z, X',
    description: 'The corners.',
    content: 'qaq p;p zaz xsx pizza quiz quick zap extra x-ray pop quote',
    minWpm: 30,
    minAccuracy: 96,
  },
  {
    id: 12,
    title: 'Full Keyboard Mastery',
    description: 'Common English sentences.',
    content:
      'The quick brown fox jumps over the lazy dog. Pack my box with five dozen liquor jugs. Sphinx of black quartz, judge my vow.',
    minWpm: 35,
    minAccuracy: 96,
  },
];
