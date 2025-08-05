import { HfInference } from "@huggingface/inference";
import { NextRequest, NextResponse } from "next/server";

const hf = new HfInference(process.env.HUGGINGFACE_API_KEY);

export const runtime = "edge";

export async function POST(req: NextRequest) {
  const { image } = await req.json();
  try {
    const result = await hf.objectDetection({
      model: "microsoft/conditional-detr-resnet-50",
      data: image,
    });
    return NextResponse.json(result);
  } catch (e) {
    const error = e instanceof Error ? e.message : String(e);
    return NextResponse.json({ error }, { status: 500 });
  }
}