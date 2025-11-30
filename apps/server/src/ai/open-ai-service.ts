import OpenAI from 'openai';
import { zodResponseFormat } from 'openai/helpers/zod';
import { z } from 'zod';

let openAIClient: OpenAI | undefined;
if (process.env.OPENAI_API_KEY && process.env.OPENAI_PROJECT_ID && process.env.OPENAI_ORG_ID) {
  openAIClient = new OpenAI({
    apiKey: process.env.OPENAI_API_KEY,
    project: process.env.OPENAI_PROJECT_ID,
    organization: process.env.OPENAI_ORG_ID,
  });
}

const BookInsights = z.object({
  genres: z.string().array(),
  summary: z.string(),
});

export async function getBookInsights(bookTitle: string, bookAuthor: string) {
  const response = await openAIClient?.responses.parse({
    model: "gpt-4o",
    input: [
      {
        role: "system",
        content:
          "You are an expert librarian. Respond with details about the book given the title and author.",
      },
      {
        role: "user",
        content: `What can you tell me about the book "${bookTitle}" by ${bookAuthor}?`,
      },
    ],
    schema: BookInsights, // 新 SDK 直接用 schema，不需要 zodResponseFormat
  });

  return response?.output; // 已自动经过 Zod 解析
}
