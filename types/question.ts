export type Question = {
  type: "multiple" | "boolean";
  difficulty: string;
  category: string;
  question: string;
  correct_answer: string;
  incorrect_answers: string[];
};

export type QuestionsResponse = {
  response_code: number;
  results: Question[];
};
