import { NextRequest, NextResponse } from 'next/server'
import { chatCompletion, Message } from '@/lib/ai'

export async function POST(req: NextRequest) {
  try {
    const { messages } = await req.json() as { messages: Message[] }
    const reply = await chatCompletion(messages)
    return NextResponse.json({ reply })
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 500 })
  }
}
