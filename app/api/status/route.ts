// Built With Love - AbuiBrahim
import { NextResponse } from "next/server";
export async function GET(){return NextResponse.json({demo:!process.env.GEMINI_API_KEY,gemini:Boolean(process.env.GEMINI_API_KEY),elevenLabs:Boolean(process.env.ELEVENLABS_API_KEY),assemblyAI:Boolean(process.env.ASSEMBLYAI_API_KEY)});}
