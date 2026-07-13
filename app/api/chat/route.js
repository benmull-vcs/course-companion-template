import OpenAI from 'openai';

// Vercel Hobby tier defaults to a 10s function timeout — too short for a
// classroom-loaded local model, which can occasionally run past that under
// concurrent student traffic. Hobby allows up to 60s with this export.
export const maxDuration = 60;

const client = new OpenAI({
  baseURL: process.env.OLLAMA_BASE_URL,
  apiKey: 'ollama', // unused by Ollama, but the SDK requires a non-empty value
  defaultHeaders: {
    'CF-Access-Client-Id': process.env.CF_ACCESS_CLIENT_ID,
    'CF-Access-Client-Secret': process.env.CF_ACCESS_CLIENT_SECRET,
  },
});

export async function POST(req) {
  const { messages } = await req.json();
  const completion = await client.chat.completions.create({
    model: process.env.OLLAMA_MODEL,
    messages,
  });
  return Response.json(completion.choices[0].message);
}
