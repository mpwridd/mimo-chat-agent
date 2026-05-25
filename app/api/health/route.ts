import { NextResponse } from 'next/server'

export async function GET() {
  return NextResponse.json({
    status: 'ok',
    model: process.env.OPENAI_MODEL || 'unknown',
    timestamp: new Date().toISOString(),
  })
}
