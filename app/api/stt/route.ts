// Built With Love - AbuiBrahim
import { transcribeAudio } from "@/lib/ai/server";
export async function POST(request:Request){try{const form=await request.formData();const audio=form.get("audio");if(!(audio instanceof Blob))return Response.json({error:"Audio file required"},{status:400});return Response.json(await transcribeAudio(audio));}catch{return Response.json({error:"Transcription unavailable"},{status:503});}}
