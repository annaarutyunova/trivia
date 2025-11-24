import type { NextApiRequest, NextApiResponse } from "next";
import type { Category } from "@/types/category";

type Categories = {
  trivia_categories: Category[];
}

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse<Categories | {error: string}>,
) {
    try {
      const response = await fetch("https://opentdb.com/api_category.php");
      if (!response.ok) {
        throw new Error(`Failed to fetch categories: ${response.statusText}`);
      }
      const data = await response.json();
      res.status(200).json(data.trivia_categories)
    } catch (err: any) {
      console.log(err)
      res.status(500).json({ error: err.message || "Internal Server Error" });
    }
  }
