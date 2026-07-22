// Built With Love - AbuiBrahim
"use client";import {I18nProvider} from "@/lib/i18n/context";import {SmoothScroll} from "./SmoothScroll";export function AppProviders({children}:{children:React.ReactNode}){return <I18nProvider><SmoothScroll/>{children}</I18nProvider>}
