import { ChatMessages, ColumnData } from "@/app/types";
import { GoogleGenerativeAI } from "@google/generative-ai"
const gemAPIKey = process.env.GEMINI_API_KEY;
if (!gemAPIKey) throw new Error('Generative AI client not initialized');
const genAI = new GoogleGenerativeAI(gemAPIKey)

export async function POST(req: Request) {
  try {
    const { columns, history, message }: { columns: ColumnData[], history: ChatMessages[], message: string } = await req.json()

    const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash" })

    const taskContext = columns
      .map(col => {
        if (col.tasks.length === 0) return null
        const taskLines = col.tasks
          .map(t => `  - ${t.label} (${t.priority} priority${t.done ? ', done' : ''})`)
          .join('\n')
        return `${col.label} (${col.date}):\n${taskLines}`
      })
      .filter(Boolean)
      .join('\n\n')

    const historyText = history
      .map(m => `${m.role === 'user' ? 'User' : 'Assistant'}: ${m.text}`)
      .join('\n')

    const prompt = `
You are a productivity assistant inside a todo app called Slate.
Be concise and direct. Maximum 3 sentences per reply.
Never make up tasks that aren't in the list.

Here are all the user's tasks:
${taskContext || 'No tasks yet.'}

${historyText ? `Previous conversation:\n${historyText}\n` : ''}
User: ${message}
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
        'X-Accel-Buffering': 'no',
        'Cache-Control': 'no-cache, no-transform',
      }
    })

  } catch (err) {
    console.error('chat error:', err)
    return Response.json({ error: err instanceof Error ? err.message : 'An unknown error occurred' }, { status: 500 })
  }
}