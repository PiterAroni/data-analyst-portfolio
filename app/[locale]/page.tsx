import PortfolioShell from "@/components/portfolio-shell";
import {Locale,locales} from "@/lib/content";
import {notFound} from "next/navigation";
export function generateStaticParams(){return locales.map(locale=>({locale}))}
export default async function LocaleHome({params}:{params:Promise<{locale:string}>}){const {locale}=await params; if(!locales.includes(locale as Locale))notFound();return <PortfolioShell locale={locale as Locale}/>}
