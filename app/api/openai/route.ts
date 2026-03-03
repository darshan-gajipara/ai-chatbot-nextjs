import { streamText } from "ai";
import { createOpenAI } from "@ai-sdk/openai";
import { initialMessages } from "@/lib/data";

const openai = createOpenAI({
  apiKey: process.env.OPENAI_API_KEY!,
  compatibility: "strict",
});

// export const runtime = "edge";
export const runtime = "nodejs";


export async function POST(req: Request) {
  const { messages } = await req.json();

  const stream = await streamText({
    model: openai("gpt-5.1"),
    messages: [initialMessages, ...messages],
    temperature: 1,
  });

  return stream.toDataStreamResponse();
}
