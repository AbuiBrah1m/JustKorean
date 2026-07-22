// Built With Love - AbuiBrahim
"use client";
import {createContext,useContext,useEffect,useMemo,useState} from "react";
import {dictionaries,type Dictionary,type Locale} from "./dictionaries";
type Value={locale:Locale;t:Dictionary;toggle:()=>void};const Context=createContext<Value|undefined>(undefined);
export function I18nProvider({children}:{children:React.ReactNode}){const [locale,setLocale]=useState<Locale>("ar");useEffect(()=>{const saved=localStorage.getItem("sori-locale");if(saved==="en")setLocale("en")},[]);useEffect(()=>{document.documentElement.lang=locale;document.documentElement.dir=locale==="ar"?"rtl":"ltr"},[locale]);const value=useMemo<Value>(()=>({locale,t:dictionaries[locale] as Dictionary,toggle:()=>setLocale(v=>{const n=v==="ar"?"en":"ar";localStorage.setItem("sori-locale",n);return n})}),[locale]);return <Context.Provider value={value}>{children}</Context.Provider>};
export function useI18n(){const value=useContext(Context);if(!value)throw new Error("I18nProvider missing");return value;}
