"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { ArrowLeft, ChartColumnIncreasing, ChevronLeft, ChevronRight, Expand, ExternalLink, MonitorPlay, ShieldCheck, X } from "lucide-react";
import type { Locale } from "@/lib/content";

type Evidence = { src: string; title: string; detail: string; alt: string; width: number; height: number };

const content = {
  es: {
    interactiveDescription: "Explora los indicadores, gráficos y filtros interactivos del análisis de tickets de soporte.",
    openInteractive: "Abrir dashboard en Power BI",
    back: "Volver a proyectos",
    label: "CASO DE ESTUDIO 01 · BUSINESS INTELLIGENCE",
    summary: "Análisis de incidencias, tiempos de resolución y desempeño de soporte TI a partir de un conjunto de datos sintéticos. Del tratamiento de datos al dashboard final de Power BI.",
    warning: "Proyecto demostrativo con datos sintéticos. Los indicadores mostrados son referenciales y no representan operaciones reales.",
    metrics: [["2,600", "Tickets sintéticos"], ["93.58 %", "Finalizados"], ["17.77 h", "Mediana de resolución"], ["58.41 %", "Resueltos en ≤24 h*"], ["6.42 %", "Pendientes"]],
    metricNote: "*Sobre los tickets con tiempo de resolución registrado.",
    contextLabel: "01 / CONTEXTO",
    contextTitle: "El problema y el objetivo",
    context: "Una mesa de ayuda necesita entender qué incidencias recibe, dónde se concentra la demanda y cuánto tarda en resolverlas. Sin indicadores consistentes, es difícil comparar prioridades, identificar categorías frecuentes o analizar casos prolongados.",
    goal: "Diseñar una solución de Business Intelligence que organice un escenario de 2,600 tickets sintéticos y permita explorar la demanda, los tiempos de resolución y el desempeño del servicio con métricas claras.",
    approachLabel: "02 / METODOLOGÍA",
    approachTitle: "Del dato al indicador",
    stages: [
      { title: "Preparación en Power Query", text: "Promoción de encabezados y configuración de tipos de datos mediante lenguaje M: fechas de registro y atención como datetime y horas de resolución como número." },
      { title: "Modelo dimensional", text: "FactTickets se relaciona mediante cardinalidades 1:* con DimFecha, DimArea, DimCategoria, DimTecnico y DimRangoResolucion. Las medidas DAX se agrupan en una tabla independiente." },
      { title: "Definición de métricas", text: "Indicadores de volumen, finalización, mediana y resolución en 24 horas. La medida mostrada excluye del denominador los tickets sin tiempo de resolución registrado." },
      { title: "Visualización y análisis", text: "Dashboard con cinco segmentadores, KPI, evolución mensual, demanda por áreas, categorías, prioridades, rangos de resolución y rendimiento por técnico." }
    ],
    evidenceLabel: "03 / EVIDENCIAS",
    evidenceTitle: "Evidencias del proceso",
    evidenceIntro: "Las capturas provienen del proyecto sintético de Power BI. Haz clic en cualquiera para verla ampliada.",
    evidence: [
      { src: "/images/helpdesk/power-query.png", title: "Transformación en Power Query", detail: "Tabla FactTickets, código M y panel de pasos aplicados visibles.", alt: "Power Query mostrando FactTickets, conversión de tipos y pasos aplicados", width: 1713, height: 816 },
      { src: "/images/helpdesk/modelo-estrella.png", title: "Modelo de datos", detail: "Relaciones entre FactTickets, cinco dimensiones y tabla de medidas.", alt: "Vista de relaciones del modelo estrella de Power BI", width: 791, height: 751 },
      { src: "/images/helpdesk/medida-dax.png", title: "Medida DAX: % Resueltos 24h", detail: "Cálculo con DIVIDE, CALCULATE y exclusión de tiempos en blanco.", alt: "Código DAX de porcentaje de tickets resueltos dentro de 24 horas", width: 416, height: 169 }
    ] as Evidence[],
    dashboardLabel: "04 / RESULTADO",
    dashboardTitle: "Dashboard final de Power BI",
    dashboardIntro: "El panel sintetiza el volumen de incidencias y permite explorar tendencias, prioridades, categorías y técnicos. Por ahora está disponible como captura completa.",
    dashboardAlt: "Dashboard final de IT Support Helpdesk Analytics con cinco KPI y seis visualizaciones",
    expand: "Ver captura completa",
    embedTitle: "IT Support Helpdesk Analytics",
    embedBadge: "Dashboard interactivo",
    insightsLabel: "05 / INTERPRETACIÓN",
    insightsTitle: "Hallazgos principales",
    insights: [
      { value: "93.58 %", title: "Alto porcentaje de finalización", text: "La mayor parte de los 2,600 tickets sintéticos figura como finalizada, mientras el 6.42 % permanece pendiente." },
      { value: "58.41 %", title: "Resolución dentro de 24 horas", text: "Poco más de la mitad de los tickets con tiempo de resolución registrado cumple el umbral de 24 horas; la mediana es de 17.77 h." },
      { value: "546", title: "Mayor demanda por área", text: "Finanzas y administración registra el mayor volumen, seguido de Atención al usuario (417) y Administración interna (367)." },
      { value: "523", title: "Categoría más frecuente", text: "Impresora encabeza las incidencias; le siguen Usuario y accesos (510) y PC / Laptop (457)." },
      { value: "298", title: "Casos de más de siete días", text: "Los tiempos prolongados justifican analizar casos atípicos y proponer seguimiento diferenciado." }
    ],
    recommendTitle: "Recomendaciones para el escenario simulado",
    recommendations: ["Monitorear los casos que superan siete días y revisar sus causas.", "Priorizar el análisis de categorías de alta demanda: impresoras, accesos y PC/Laptop.", "Revisar periódicamente el indicador de resolución ≤24 h por prioridad y técnico."],
    learningTitle: "Competencias demostradas",
    learningText: "Preparación y tipado de datos con Power Query, modelado estrella, definición de medidas DAX, construcción de KPI y comunicación visual de hallazgos. El caso representa un escenario simulado, no una evaluación real de una institución.",
    imageClose: "Cerrar vista ampliada", imageNext: "Imagen siguiente", imagePrev: "Imagen anterior"
  },
  en: {
    interactiveDescription: "Explore interactive support ticket metrics, charts, and filters.",
    openInteractive: "Open dashboard in Power BI",
    back: "Back to projects",
    label: "CASE STUDY 01 · BUSINESS INTELLIGENCE",
    summary: "Analysis of IT support ticket volume, resolution times, and service performance using synthetic data, from data preparation to the final Power BI dashboard.",
    warning: "Demonstration project using synthetic data. The metrics are illustrative and do not represent actual operations.",
    metrics: [["2,600", "Synthetic tickets"], ["93.58%", "Completed"], ["17.77 h", "Median resolution"], ["58.41%", "Resolved in ≤24 h*"], ["6.42%", "Pending"]],
    metricNote: "*Among tickets with a recorded resolution time.",
    contextLabel: "01 / CONTEXT",
    contextTitle: "The problem and goal",
    context: "An IT help desk needs to understand the incidents it receives, where demand is concentrated, and how long resolution takes. Without consistent metrics, it is difficult to compare priorities, find frequent categories, or examine long-running cases.",
    goal: "Build a Business Intelligence solution for a simulated set of 2,600 tickets to explore demand, resolution times, and service performance through clear metrics.",
    approachLabel: "02 / METHOD",
    approachTitle: "From data to insights",
    stages: [
      { title: "Power Query preparation", text: "Promoted headers and assigned data types using M: registration and attention timestamps as datetime, and resolution hours as a number." },
      { title: "Dimensional modeling", text: "FactTickets has 1:* relationships with DimFecha, DimArea, DimCategoria, DimTecnico, and DimRangoResolucion. DAX measures are organized in a separate table." },
      { title: "Metrics definition", text: "Ticket counts, completion rate, median resolution, and resolution within 24 hours. The selected measure excludes tickets without a recorded resolution time from the denominator." },
      { title: "Visualization and analysis", text: "Dashboard with five slicers, KPIs, monthly trends, demand by area, categories, priorities, resolution buckets, and technician performance." }
    ],
    evidenceLabel: "03 / EVIDENCE",
    evidenceTitle: "Evidence of the workflow",
    evidenceIntro: "Screenshots from the synthetic Power BI project. Select an image to enlarge it.",
    evidence: [
      { src: "/images/helpdesk/power-query.png", title: "Power Query transformation", detail: "FactTickets, M expression, and applied steps panel.", alt: "Power Query showing FactTickets, changed data types, and applied steps", width: 1713, height: 816 },
      { src: "/images/helpdesk/modelo-estrella.png", title: "Data model", detail: "Relationships among FactTickets, five dimensions, and a measures table.", alt: "Power BI star schema relationships view", width: 791, height: 751 },
      { src: "/images/helpdesk/medida-dax.png", title: "DAX measure: resolved within 24h", detail: "DIVIDE, CALCULATE, and excluding missing resolution times.", alt: "DAX formula calculating percent resolved within 24 hours", width: 416, height: 169 }
    ] as Evidence[],
    dashboardLabel: "04 / OUTCOME",
    dashboardTitle: "Final Power BI dashboard",
    dashboardIntro: "The report summarizes incident volume and supports exploration of trends, priorities, categories, and technicians. For now, a full screenshot is available.",
    dashboardAlt: "Final IT Support Helpdesk Analytics dashboard with five KPIs and six visualizations",
    expand: "View full screenshot",
    embedTitle: "IT Support Helpdesk Analytics",
    embedBadge: "Interactive dashboard",
    insightsLabel: "05 / INTERPRETATION",
    insightsTitle: "Key findings",
    insights: [
      { value: "93.58%", title: "High completion rate", text: "Most of the 2,600 synthetic tickets are completed; 6.42% remain pending." },
      { value: "58.41%", title: "Resolution within 24 hours", text: "Just over half of tickets with a recorded resolution time meet the 24-hour threshold; median resolution is 17.77 hours." },
      { value: "546", title: "Highest demand by area", text: "Finance and administration has the highest volume, followed by User services (417) and Internal administration (367)." },
      { value: "523", title: "Most frequent category", text: "Printer tickets lead, followed by User accounts and access (510) and PC / Laptop (457)." },
      { value: "298", title: "Cases over seven days", text: "Long-running cases suggest examining outliers and introducing more targeted follow-up." }
    ],
    recommendTitle: "Recommendations for the simulated scenario",
    recommendations: ["Monitor cases exceeding seven days and analyze their causes.", "Examine recurring demand in printers, access requests, and PCs/laptops.", "Track resolution ≤24 h regularly by priority and technician."],
    learningTitle: "Skills demonstrated",
    learningText: "Power Query data typing and preparation, star schema modeling, DAX measure definition, KPI design, and visual communication of findings. This is a simulated case, not an assessment of a real organization.",
    imageClose: "Close enlarged image", imageNext: "Next image", imagePrev: "Previous image"
  }
};

const helpdeskPowerBiUrl = "https://app.powerbi.com/view?r=eyJrIjoiOTEzM2RlOGMtYjY3Zi00OWU0LWIwYjMtMWY1NzE3YjE4ZTJmIiwidCI6ImNjYjUwZjQzLTQwYTMtNDVkYy1iMWM1LTA4Yzc3Y2U4ZTVlYiIsImMiOjR9";

export default function HelpdeskCaseStudy({ locale }: { locale: Locale }) {
  const t = content[locale];
  const [active, setActive] = useState<number | null>(null);
  useEffect(() => {
    if (active === null) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setActive(null);
      if (event.key === "ArrowRight") setActive(index => index === null ? null : (index + 1) % 4);
      if (event.key === "ArrowLeft") setActive(index => index === null ? null : (index + 3) % 4);
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [active]);
  const allImages = [
    { src: "/images/helpdesk/dashboard-final.png", title: t.dashboardTitle, alt: t.dashboardAlt, width: 1273, height: 792 },
    ...t.evidence.map(x => ({ src: x.src, title: x.title, alt: x.alt, width: x.width, height: x.height }))
  ];
  const shown = active === null ? null : allImages[active];
  return <article className="helpdesk-case">
    <Link href={`/${locale}/#projects`} className="back"><ArrowLeft size={16}/>{t.back}</Link>
    <header className="helpdesk-hero">
      <span className="helpdesk-kicker"><ChartColumnIncreasing size={16}/>{t.label}</span>
      <h1>IT Support <span>Helpdesk Analytics</span></h1>
      <p>{t.summary}</p>
      <div className="helpdesk-tech">{["Power BI", "Power Query", "DAX", "SQL", "PostgreSQL"].map(x => <span key={x}>{x}</span>)}</div>
    </header>
    <div className="helpdesk-disclaimer"><ShieldCheck size={19} aria-hidden="true"/><p>{t.warning}</p></div>
    <div className="helpdesk-metrics">{t.metrics.map(m => <div key={m[1]}><strong>{m[0]}</strong><span>{m[1]}</span></div>)}</div>
    <p className="helpdesk-footnote">{t.metricNote}</p>

    <section className="helpdesk-section"><span className="helpdesk-overline">{t.contextLabel}</span><h2>{t.contextTitle}</h2><div className="helpdesk-context"><p>{t.context}</p><p>{t.goal}</p></div></section>
    <section className="helpdesk-section"><span className="helpdesk-overline">{t.approachLabel}</span><h2>{t.approachTitle}</h2><div className="helpdesk-steps">{t.stages.map((step, i) => <div key={step.title} className="helpdesk-step"><div className="helpdesk-step-number">0{i + 1}</div><div><h3>{step.title}</h3><p>{step.text}</p></div></div>)}</div></section>

    <section className="helpdesk-section"><span className="helpdesk-overline">{t.evidenceLabel}</span><h2>{t.evidenceTitle}</h2><p className="helpdesk-section-intro">{t.evidenceIntro}</p><div className="helpdesk-evidence-grid">{t.evidence.map((item, i) => <button type="button" key={item.src} className="helpdesk-evidence" onClick={() => setActive(i+1)}><div className="helpdesk-evidence-image"><Image src={item.src} alt={item.alt} width={item.width} height={item.height} sizes="(max-width: 700px) 100vw, 33vw"/><span className="helpdesk-zoom"><Expand size={16}/></span></div><div className="helpdesk-evidence-text"><h3>{item.title}</h3><p>{item.detail}</p></div></button>)}</div></section>

    <section className="helpdesk-section"><span className="helpdesk-overline">{t.dashboardLabel}</span><h2>{t.dashboardTitle}</h2><p className="helpdesk-section-intro">{t.dashboardIntro}</p><button type="button" className="helpdesk-dashboard-shot" onClick={() => setActive(0)} aria-label={t.expand}><Image src="/images/helpdesk/dashboard-final.png" alt={t.dashboardAlt} width={1273} height={792} sizes="(max-width: 800px) 100vw, 80vw"/><span><Expand size={17}/>{t.expand}</span></button><div className="helpdesk-embed"><div className="helpdesk-embed-icon"><MonitorPlay size={28}/></div><div className="helpdesk-embed-body"><div className="helpdesk-embed-heading"><h3>{t.embedTitle}</h3><span>{t.embedBadge}</span></div><p>{t.interactiveDescription}</p><div className="powerbi-frame-wrap"><iframe src={helpdeskPowerBiUrl} title={t.embedTitle} loading="lazy" allowFullScreen /></div><a className="powerbi-open-link" href={helpdeskPowerBiUrl} target="_blank" rel="noopener noreferrer"><ExternalLink size={15}/>{t.openInteractive}</a></div></div></section>

    <section className="helpdesk-section"><span className="helpdesk-overline">{t.insightsLabel}</span><h2>{t.insightsTitle}</h2><div className="helpdesk-insights">{t.insights.map(x => <div key={x.title}><span>{x.value}</span><h3>{x.title}</h3><p>{x.text}</p></div>)}</div><div className="helpdesk-recommend"><h3>{t.recommendTitle}</h3><ul>{t.recommendations.map(x => <li key={x}>{x}</li>)}</ul></div><div className="helpdesk-learning"><h3>{t.learningTitle}</h3><p>{t.learningText}</p></div></section>

    {shown && <div className="helpdesk-lightbox" role="dialog" aria-modal="true" aria-label={shown.title}>
      <button className="helpdesk-lightbox-bg" onClick={() => setActive(null)} aria-label={t.imageClose}/>
      <div className="helpdesk-lightbox-content"><div className="helpdesk-lightbox-head"><strong>{shown.title}</strong><button type="button" onClick={() => setActive(null)} aria-label={t.imageClose}><X size={23}/></button></div><Image src={shown.src} alt={shown.alt} width={shown.width} height={shown.height} sizes="96vw"/><div className="helpdesk-lightbox-controls"><button type="button" onClick={() => setActive(a => a===null?a:(a+allImages.length-1)%allImages.length)} aria-label={t.imagePrev}><ChevronLeft size={18}/></button><span>{(active ?? 0)+1} / {allImages.length}</span><button type="button" onClick={() => setActive(a => a===null?a:(a+1)%allImages.length)} aria-label={t.imageNext}><ChevronRight size={18}/></button></div></div>
    </div>}
  </article>;
}
