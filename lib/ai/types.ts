// Built With Love - AbuiBrahim
export type VocabItem={korean:string;romanization:string;arabic:string};
export type TutorRequest={transcript:string;scenarioId:string;locale:"ar"|"en";targetPhrase:string};
export type TutorReply={korean:string;romanization:string;arabic:string;english:string;correction:{heard:string;correct:string;reason:string};vocabulary:VocabItem[];grammar:string;demo:boolean};
export interface LLMProvider{reply(input:TutorRequest):Promise<TutorReply>}
export interface TTSProvider{synthesize(text:string):Promise<ArrayBuffer|null>}
export interface STTProvider{transcribe(audio:Blob):Promise<{text:string;confidence:number}>}
