// Built With Love - AbuiBrahim
export type Scenario={id:string;icon:string;titleAr:string;titleEn:string;target:string;romanization:string;systemPrompt:string};
export const scenarios:Scenario[]=[
{id:"intro",icon:"안",titleAr:"التعريف بالنفس",titleEn:"Self introduction",target:"저는 이브라힘이에요",romanization:"Jeoneun Ibeurahim-ieyo",systemPrompt:"You are a patient Korean tutor role-playing a first meeting. Teach polite introductions to an Arabic speaker."},
{id:"cafe",icon:"☕",titleAr:"طلب القهوة والطعام",titleEn:"Coffee & food",target:"아메리카노 한 잔 주세요",romanization:"Amerikano han jan juseyo",systemPrompt:"Role-play a Seoul cafe server. Elicit polite ordering with 주세요 and Korean counters."},
{id:"airport",icon:"✈",titleAr:"المطار والاتجاهات",titleEn:"Airport & directions",target:"공항에 어떻게 가요?",romanization:"Gonghang-e eotteoke gayo?",systemPrompt:"Role-play a helpful local giving simple transport directions in polite Korean."},
{id:"shopping",icon:"₩",titleAr:"التسوق",titleEn:"Shopping",target:"이거 얼마예요?",romanization:"Igeo eolmayeyo?",systemPrompt:"Role-play a shop assistant. Practice prices, sizes, colors, and respectful requests."},
{id:"friends",icon:"♡",titleAr:"تكوين صداقات",titleEn:"Making friends",target:"같이 커피 마실래요?",romanization:"Gachi keopi masillaeyo?",systemPrompt:"Role-play a friendly peer while explaining when casual versus polite speech is appropriate."},
{id:"work",icon:"직",titleAr:"أساسيات مقابلة العمل",titleEn:"Interview basics",target:"제 강점은 책임감이에요",romanization:"Je gangjeomeun chaegimgam-ieyo",systemPrompt:"Role-play a supportive Korean interviewer. Teach formal self-description and workplace honorifics."}
];
