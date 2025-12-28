import { NextResponse } from "next/server"
import { buildPrompt } from "@/lib/prompt"

export async function POST(req: Request) {
  try {
    const body = await req.json()
    const { recordText, recordType, location, year } = body

    if (!recordText) {
      return NextResponse.json(
        { error: "No record text provided" },
        { status: 400 }
      )
    }

    const prompt = buildPrompt({
      recordText,
      recordType,
      location,
      year,
    })

    const response = await fetch("https://api.openai.com/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${process.env.OPENAI_API_KEY}`,
      },
      body: JSON.stringify({
        model: "gpt-4.1-mini",
        messages: [{ role: "user", content: prompt }],
        temperature: 0.3,
      }),
    })

    const data = await response.json()

    const explanation = data.choices?.[0]?.message?.content

    return NextResponse.json({ explanation })
  } catch (error) {
    return NextResponse.json(
      { error: "Failed to generate explanation" },
      { status: 500 }
    )
  }
}
