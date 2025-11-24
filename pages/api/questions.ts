import type { NextApiRequest, NextApiResponse } from "next";
import type { Question, QuestionsResponse } from "@/types/question";
import he from "he";


export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse<Question[] | { error: string }>
) {
  try {
    const { category, level } = req.query;
    console.log(level);

    if (!category || !level) {
      return res.status(400).json({ error: "Category and difficulty level are required" });
    }

    const categoryID = Number(category);
    if (isNaN(categoryID)) {
      return res.status(400).json({ error: "Category must be a number" });
    }

    const response = await fetch(
      `https://opentdb.com/api.php?amount=6&category=${categoryID}&difficulty=${level}&type=multiple`
    );

    if (!response.ok) throw new Error("Failed to fetch questions");

    const data: QuestionsResponse = await response.json();
    data.results = data.results.map((q: Question) => ({
      ...q,
      question: he.decode(q.question),
      correct_answer: he.decode(q.correct_answer),
      incorrect_answers: q.incorrect_answers.map((a: string) => he.decode(a)),
    }));

    res.status(200).json(data.results);
  } catch (error: any) {
    res.status(500).json({ error: error.message || "Internal Server Error" });
  }
}
