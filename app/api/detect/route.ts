import { HfInference } from "@huggingface/inference";
import { NextRequest, NextResponse } from "next/server";

const hf = new HfInference(process.env.HUGGINGFACE_API_KEY);

export const runtime = "edge"; // exécution ultra-rapide sur Vercel

export async function POST(req: NextRequest) {
  const { image } = await req.json(); // image en base64 ou URL
  try {
    const result = await hf.objectDetection({
      model: "microsoft/conditional-detr-resnet-50", // modèle public HF
      data: image,
    });
    return NextResponse.json(result);
  } catch (e: any) {
    return NextResponse.json({ error: e.message }, { status: 500 });
  }
}