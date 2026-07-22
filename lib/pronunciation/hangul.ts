// Built With Love - AbuiBrahim
export type Phoneme={symbol:string;syllable:string;syllableIndex:number;role:"onset"|"nucleus"|"coda"};
const onsets=["g","kk","n","d","tt","r","m","b","pp","s","ss","","j","jj","ch","k","t","p","h"];
const vowels=["a","ae","ya","yae","eo","e","yeo","ye","o","wa","wae","oe","yo","u","wo","we","wi","yu","eu","ui","i"];
const codas=["","k","k","k","n","n","n","t","l","k","m","l","l","p","l","m","p","p","t","t","ng","t","t","k","t","p","h"];
export function hangulToPhonemes(text:string):Phoneme[]{const out:Phoneme[]=[];[...text].forEach((char,index)=>{const code=char.charCodeAt(0)-0xac00;if(code<0||code>11171){if(/[a-zA-Z]/.test(char))out.push({symbol:char.toLowerCase(),syllable:char,syllableIndex:index,role:"nucleus"});return;}const onset=Math.floor(code/588);const vowel=Math.floor((code%588)/28);const coda=code%28;const values:[[string,"onset"],[string,"nucleus"],[string,"coda"]]=[[onsets[onset]??"","onset"],[vowels[vowel]??"","nucleus"],[codas[coda]??"","coda"]];values.forEach(([symbol,role])=>{if(symbol)out.push({symbol,syllable:char,syllableIndex:index,role});});});return out;}
export function normalizedSpeechToPhonemes(text:string){return hangulToPhonemes(text.normalize("NFC").replace(/[^가-힣a-zA-Z]/g,""));}
