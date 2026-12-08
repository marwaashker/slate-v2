import { Task } from "@/app/types";
import { GoogleGenerativeAI } from "@google/generative-ai"
const gemAPIKey = process.env.GEMINI_API_KEY;
if (!gemAPIKey) throw new Error('Generative AI client not initialized');
const genAI = new GoogleGenerativeAI(gemAPIKey)

export async function POST(req: Request) {
  try {
    const { tasks }: { tasks: Task[] } = await req.json()

    const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash" })

    const prompt = `
You are a productivity assistant inside a todo app called Slate.
The user gives you their task list for today.
Write a short morning briefing — maximum 3 sentences.
Be direct, warm, and specific about their actual tasks.
Do not use bullet points. Do not say "Here is your briefing".
Just write naturally as if talking to them.

My tasks for today:
${tasks.length === 0
        ? 'No tasks yet.'
        : tasks.map(t => `- ${t.label} (${t.priority} priority${t.done ? ', done' : ''})`).join('\n')
      }
    `

    const result = await model.generateContentStream(prompt)


    const stream = new ReadableStream({
      async start(controller) {
        for await (const chunk of result.stream) {
          const text = chunk.text()
          if (text) {
            controller.enqueue(new TextEncoder().encode(text))
          }
        }
        controller.close()
      }
    })

    return new Response(stream, {
      headers: {
        'Content-Type': 'text/plain; charset=utf-8',
        'Transfer-Encoding': 'chunked',
      }
    })

  } catch (err) {
    console.error('brief error:', err)
    return Response.json({ error: err instanceof Error ? err.message : 'An unknown error occurred' }, { status: 500 })
  }
}