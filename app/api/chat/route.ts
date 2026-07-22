// Built With Love - AbuiBrahim
import { NextResponse } from "next/server";
import { createTutorReply } from "@/lib/ai/server";
import type { TutorRequest } from "@/lib/ai/types";
export async function POST(request:Request){try{const body=(await request.json()) as TutorRequest;if(!body.transcript||!body.scenarioId)return NextResponse.json({error:"Invalid request"},{status:400});return NextResponse.json(await createTutorReply(body));}catch{return NextResponse.json({error:"Tutor service unavailable"},{status:500});}}
