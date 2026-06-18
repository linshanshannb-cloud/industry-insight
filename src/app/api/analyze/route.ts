import { NextRequest, NextResponse } from "next/server";
import OpenAI from "openai";
import { industryAnalysisSchema, SYSTEM_PROMPT } from "@/lib/prompts";
import { getMockAnalysis } from "@/lib/mock-data";

export async function POST(request: NextRequest) {
  try {
    const { industry } = await request.json();

    if (!industry || typeof industry !== "string") {
      return NextResponse.json({ error: "请提供行业关键词" }, { status: 400 });
    }

    const apiKey = process.env.OPENAI_API_KEY;
    const baseURL = process.env.OPENAI_BASE_URL || "https://api.deepseek.com";
    const model = process.env.OPENAI_MODEL || "deepseek-chat";

    if (!apiKey || apiKey === "sk-your-key-here") {
      return NextResponse.json({ ...getMockAnalysis(industry), _source: "mock" });
    }

    const openai = new OpenAI({ apiKey, baseURL });

    const completion = await openai.chat.completions.create({
      model,
      messages: [
        { role: "system", content: SYSTEM_PROMPT },
        { role: "user", content: `请分析行业：${industry}` },
      ],
      response_format: { type: "json_object" },
      temperature: 0.7,
    });

    const content = completion.choices[0]?.message?.content;

    if (!content) {
      return NextResponse.json({ error: "AI 未返回有效内容" }, { status: 500 });
    }

    const parsed = industryAnalysisSchema.parse(JSON.parse(content));
    return NextResponse.json({ ...parsed, _source: "ai" });
  } catch (error) {
    console.error("Analysis API error:", error);
    return NextResponse.json(
      { error: "分析失败，请稍后重试" },
      { status: 500 }
    );
  }
}
