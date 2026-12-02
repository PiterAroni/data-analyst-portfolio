import PortfolioShell from "@/components/portfolio-shell";
import {Locale,locales,ProjectId,projects} from "@/lib/content";
import {notFound} from "next/navigation";
export function generateStaticParams(){return locales.flatMap(locale=>(Object.keys(projects) as ProjectId[]).map(id=>({locale,slug:projects[id].slug})))}
export default async function Project({params}:{params:Promise<{locale:string;slug:string}>}){const {locale,slug}=await params; if(!locales.includes(locale as Locale))notFound();const id=(Object.keys(projects) as ProjectId[]).find(p=>projects[p].slug===slug);if(!id)notFound();return <PortfolioShell locale={locale as Locale} project={id}/>}
