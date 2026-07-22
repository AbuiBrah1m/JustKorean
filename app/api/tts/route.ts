// Built With Love - AbuiBrahim
import { synthesizeKorean } from "@/lib/ai/server";
export async function POST(request:Request){try{const body=(await request.json()) as {text?:string};if(!body.text)return Response.json({fallback:true},{status:400});const audio=await synthesizeKorean(body.text);if(!audio)return Response.json({fallback:true});return new Response(audio,{headers:{"Content-Type":"audio/mpeg","Cache-Control":"no-store"}});}catch{return Response.json({fallback:true});}}
