
export enum Vibe {
  SILLY = 'Silly & Fun',
  GROSS = 'A Little Gross',
  DEEP = 'Deep Thinking',
  SCHOOL = 'School Life',
  RANDOM = 'Surprise Me!'
}

export interface WYRQuestion {
  id: string;
  optionA: string;
  optionB: string;
  category: Vibe;
  followUp: string;
}

export interface VoteData {
  optionA: number;
  optionB: number;
}
