"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import {usePathname} from "next/navigation";
import {House,UserRound,Layers3,FolderKanban,BriefcaseBusiness,GraduationCap,Mail,Sun,Moon,Menu,X, Github, Linkedin,Download,ExternalLink,ArrowUpRight,ArrowLeft,Languages,Database,ChartNoAxesCombined} from "lucide-react";
import {Locale,copy,projects,links,ProjectId} from "@/lib/content";
import {DashboardPreview} from "@/components/dashboard-preview";
import HelpdeskCaseStudy from "@/components/helpdesk-case-study";
import RetailCaseStudy from "@/components/retail-case-study";
import Image from "next/image";
import { professional, cvDocuments } from "@/lib/professional";
const featuredContent = {
 helpdesk: {
  es: {description: "Se analizaron 2,600 tickets sintéticos mediante Power Query, DAX y Power BI, desarrollando un modelo dimensional y un dashboard para evaluar la demanda de soporte y los tiempos de resolución.", highlight: "93.58 % de tickets finalizados"},
  en: {description: "Analyzed 2,600 synthetic tickets using Power Query, DAX, and Power BI, developing a dimensional model and dashboard to assess support demand and resolution times.", highlight: "93.58% of tickets completed"}
 },
 retail: {
  es: {description: "Se analizaron 62,887 líneas de venta utilizando PostgreSQL, SQL y Power BI, construyendo indicadores de ingresos, costos y rentabilidad para evaluar el desempeño comercial.", highlight: "58.58 % de margen bruto estimado"},
  en: {description: "Analyzed 62,887 sales line items using PostgreSQL, SQL, and Power BI, building revenue, cost, and profitability metrics to assess commercial performance.", highlight: "58.58% estimated gross margin"}
 }
};
const icons=[House,UserRound,Layers3,FolderKanban,BriefcaseBusiness,GraduationCap,Mail];
const ids=["home","about","skills","projects","experience","education","contact"];
const skillTags=["Excel","SQL","PostgreSQL","Power BI","Power Query","DAX"];
export default function PortfolioShell({locale,project}:{locale:Locale;project?:ProjectId}){
 const p=professional[locale]; const t={...copy[locale], ...p}; const pathname=usePathname();
 const [theme,setTheme]=useState<"light"|"dark">("dark");const [menu,setMenu]=useState(false); const [ready,setReady]=useState(false);
 useEffect(()=>{const saved=localStorage.getItem("portfolio-theme");const detected=window.matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light";setTheme(saved==="dark"||saved==="light"?saved:detected);setReady(true)},[]);
 useEffect(()=>{if(!ready)return; document.documentElement.dataset.theme=theme;document.documentElement.lang=locale;localStorage.setItem("portfolio-theme",theme)},[theme,ready]);
 const changeTheme=()=>setTheme(x=>x==="dark"?"light":"dark");
 const other:Locale=locale==="es"?"en":"es";
 const switchLocale=pathname.replace(/^\/(es|en)(?=\/|$)/,`/${other}`);
 const home=`/${locale}/`;
 const cv=cvDocuments[locale];
 const cvLabel=p.download;
 const social=(compact=false)=><div className={compact?"social-links small-social":"social-links"}>{links.linkedin&&<a href={links.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn"><Linkedin size={19}/></a>}{links.github&&<a href={links.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub"><Github size={19}/></a>}{links.email&&<a href={`mailto:${links.email}`} aria-label="Email"><Mail size={19}/></a>}</div>;
 return <div className="app-shell"><button className="mobile-menu" onClick={()=>setMenu(true)} aria-label="Open menu"><Menu size={22}/></button>{menu&&<button className="mobile-scrim" onClick={()=>setMenu(false)} aria-label="Close menu"/>}
 <aside className={`sidebar ${menu?"is-open":""}`}><div className="brand"><span className="brand-bars"><i/><i/><i/></span><div><strong>Portafolio</strong><small>Data Analyst</small></div><button className="close-menu" onClick={()=>setMenu(false)} aria-label="Close menu"><X size={20}/></button></div>
 <div className="identity"><div className="avatar"><Image src="/images/pedro-aroni.webp" alt={locale === "es" ? "Retrato profesional de Pedro Aroni" : "Professional portrait of Pedro Aroni"} width={384} height={384} sizes="94px" priority/></div><strong>Pedro Aroni</strong><span>Data Analyst Junior</span></div>
 <nav aria-label="Main navigation">{ids.map((id,i)=>{const I=icons[i];return <Link key={id} href={`${home}#${id}`} className={id==="home"&&!project?"active":""} onClick={()=>setMenu(false)}><I size={18}/>{t.nav[i]}</Link>})}</nav>
 {social(true)}<div className="sidebar-footer">SQL · Power BI · Excel</div></aside>
 <main className="main-column"><header className="topbar"><span className="small-logo">DATA / PORTFOLIO</span><div className="top-controls"><Link className={locale==="es"?"selected":""} href={locale==="es"?pathname:switchLocale} aria-label="Español">ES</Link><Link className={locale==="en"?"selected":""} href={locale==="en"?pathname:switchLocale} aria-label="English">EN</Link><span className="control-divider"/><button onClick={changeTheme} title={t.switchTheme} aria-label={t.switchTheme}>{theme==="dark"?<Sun size={18}/>:<Moon size={18}/>}</button></div></header>
 {project?<ProjectPage locale={locale} project={project}/>:<><section id="home" className="hero section"><div className="hero-text"><span className="eyebrow"><span className="status-dot"/>{t.role}</span><h1>{t.headline1}<br/><em>{t.headline2}</em></h1><p>{t.intro}</p><div className="hero-actions"><a className="btn btn-primary" href="#projects"><ChartNoAxesCombined size={17}/>{t.viewProjects}</a><a className="btn btn-outline" href={cv} download><Download size={17}/>{cvLabel}</a></div></div><div className="hero-art"><div className="art-panel"><div className="art-small"><span/><span/><span/><span/><span/></div><div className="art-ring"/><svg viewBox="0 0 220 90" preserveAspectRatio="none"><polyline points="0,75 30,60 65,70 92,36 125,48 164,24 185,40 220,10" fill="none" stroke="currentColor" strokeWidth="3"/><polyline points="0,75 30,60 65,70 92,36 125,48 164,24 185,40 220,10" fill="none" stroke="currentColor" strokeWidth="1" opacity=".3"/></svg></div></div></section>
 <section id="skills" className="section professional-skills">
  <div className="skill-strip">{skillTags.map(s=><span key={s}><Database size={15}/>{s}</span>)}</div>
  <div className="professional-skill-details"><div className="section-title"><h2>{p.skills}</h2></div>
   <div className="professional-grid">{p.skillGroups.map(group=><div key={group.title}><h3>{group.title}</h3><ul>{group.items.map(item=><li key={item}>{item}</li>)}</ul></div>)}</div>
  </div>
 </section>
 <section id="projects" className="section featured">
  <div className="section-title"><h2>{t.featured}</h2><span>02 / CASE STUDIES</span></div>
  <div className="project-grid">{(["helpdesk","retail"] as ProjectId[]).map(id =>
   <Link key={id} className="project-card" href={`${home}projects/${projects[id].slug}/`}>
    <div className="project-card-content">
     <span className="project-icon">{id === "retail" ? <ChartNoAxesCombined size={20}/> : <Layers3 size={20}/>}</span>
     <h3>{projects[id].title}</h3>
     <p>{featuredContent[id][locale].description}</p>
     <span className="project-card-highlight">{featuredContent[id][locale].highlight}</span>
     <div className="project-card-bottom"><div className="tags">{projects[id].tech.slice(0,3).map(x => <span key={x}>{x}</span>)}</div><ArrowUpRight size={18}/></div>
    </div>
    {id === "helpdesk" ?
     <Image className="home-helpdesk-img" src="/images/helpdesk/dashboard-final.png" alt={locale === "es" ? "Vista previa del dashboard real de Helpdesk con datos sintéticos" : "Preview of the actual Helpdesk dashboard using synthetic data"} width={1273} height={792} sizes="(max-width: 500px) 100vw, (max-width: 1100px) 40vw, 20vw"/> :
     <Image className="home-helpdesk-img" src="/images/retail/dashboard-final.png" alt={locale === "es" ? "Dashboard real de Retail Sales Analytics" : "Actual Retail Sales Analytics dashboard"} width={1425} height={798} sizes="(max-width: 500px) 100vw, (max-width: 1100px) 40vw, 20vw"/>}
   </Link>
  )}</div>
 </section>
 <section id="about" className="section content-section"><div className="section-title"><h2>{t.about}</h2></div>
  <div className="professional-split"><div className="professional-prose">{[p.aboutParagraphs[0],p.aboutParagraphs[1],p.aboutParagraphs[3]].map(text=><p key={text}>{text}</p>)}</div>
   <div className="professional-panel"><h3>{p.focusTitle}</h3><p>{p.aboutParagraphs[2]}</p><div className="tags professional-tools">{skillTags.map(tool=><span key={tool}>{tool}</span>)}</div></div>
  </div>
 </section>
 <section id="experience" className="section content-section"><div className="section-title"><h2>{t.experience}</h2></div>
  <div className="professional-split"><div className="professional-panel detail-row"><BriefcaseBusiness size={22}/><div><h3>{p.job}</h3><p>{p.employer}</p><p>{p.department}</p><p>{p.employmentDates}</p></div></div>
   <div className="professional-prose"><h3>{p.responsibilitiesTitle}</h3><ul className="professional-list">{p.responsibilities.map(item=><li key={item}>{item}</li>)}</ul></div>
  </div>
 </section>
 <section id="education" className="section content-section"><div className="section-title"><h2>{t.education}</h2></div>
  <div className="professional-panel education-panel"><div className="detail-row"><GraduationCap size={22}/><div><h3>{t.school}</h3><p>{t.degree}</p></div></div><div><p>{p.educationDates}</p><p>{p.graduation}</p></div></div>
 </section>
 <section id="certifications" className="section content-section"><div className="section-title"><h2>{p.certifications}</h2></div><div className="professional-split">{p.certificateGroups.map(group=><div className="professional-panel" key={group.title}><h3>{group.title}</h3><ul className="professional-list">{group.items.map(item=><li key={item}>{item}</li>)}</ul></div>)}</div></section>
 <section id="languages" className="section content-section"><div className="section-title"><h2>{p.languages}</h2></div><div className="professional-split">{p.languageItems.map(item=><div className="professional-panel language-panel" key={item.name}><h3>{item.name}</h3><p>{item.level}</p></div>)}</div></section>
 <section id="contact" className="section content-section"><div className="section-title"><h2>{t.contact}</h2></div><div className="professional-split"><div className="professional-prose"><p>{p.contactText}</p></div><div className="professional-panel contact-panel"><p><a className="contact-email" href={`mailto:${links.email}`}>{links.email}</a></p><p>{p.location}</p><div className="contact-actions"><a className="btn btn-outline" href={cv} download><Download size={17}/>{cvLabel}</a>{social()}</div></div></div></section></>}

 <footer>© {new Date().getFullYear()} Pedro Aroni · Data Analyst Portfolio</footer></main></div>
}
function ProjectPage({locale,project}:{locale:Locale;project:ProjectId}){
 if(project==="helpdesk")return <HelpdeskCaseStudy locale={locale}/>;
 if(project==="retail")return <RetailCaseStudy locale={locale}/>;
 return null;
}
