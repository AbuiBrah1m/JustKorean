// Built With Love - AbuiBrahim
"use client";
import {create} from "zustand";import {persist} from "zustand/middleware";
export type WhiteboardCard={id:string;type:"vocabulary"|"correction"|"grammar";korean:string;romanization:string;arabic:string};
type Attempt={score:number;at:number;scenarioId:string};type State={saved:WhiteboardCard[];attempts:Attempt[];completed:string[];save:(card:WhiteboardCard)=>void;addAttempt:(attempt:Attempt)=>void;complete:(id:string)=>void;clearProgress:()=>void};
export const useSoriStore=create<State>()(persist((set)=>({saved:[],attempts:[],completed:[],save:card=>set(s=>({saved:s.saved.some(c=>c.id===card.id)?s.saved:[card,...s.saved]})),addAttempt:attempt=>set(s=>({attempts:[...s.attempts,attempt]})),complete:id=>set(s=>({completed:s.completed.includes(id)?s.completed:[...s.completed,id]})),clearProgress:()=>set({saved:[],attempts:[],completed:[]})}),{name:"sori-progress"}));
