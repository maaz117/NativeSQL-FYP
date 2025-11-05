import { NextResponse } from "next/server";
import { OpenAIApi, Configuration } from "openai";

if (!process.env.OPENAI_API_KEY) {
  throw new Error('Missing env var from OpenAI');
}

export async function POST(req: Request) {
  const { prompt } = (await req.json()) as {
    prompt?: string;
  };

  if (!prompt) {
    return NextResponse.json({ error: 'No prompt in the request' }, { status: 400 });
  }

  const configuration = new Configuration({
    apiKey: process.env.OPENAI_API_KEY,
  });
  
  const openai = new OpenAIApi(configuration);

  const response = await openai.createChatCompletion({
    model: 'gpt-3.5-turbo',
    messages: [{role: 'system', 'content': 'Convert this into sql query, just the query. Do not give anything else'},{ role: 'user', content: prompt }],
    temperature: 0.7,
    top_p: 1,
    frequency_penalty: 0,
    presence_penalty: 0,
    max_tokens: 200,
    n: 1,
  });

  const generatedContent = response.data.choices[0].message.content;

  return new Response(JSON.stringify(generatedContent));
}
