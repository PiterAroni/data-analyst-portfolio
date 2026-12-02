"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { ArrowLeft, ChartColumnIncreasing, ChevronLeft, ChevronRight, Expand, ExternalLink, MonitorPlay, X, Database } from "lucide-react";
import type { Locale } from "@/lib/content";

type Evidence = { src: string; title: string; detail: string; alt: string; width: number; height: number };

const translations = {
  es: {
    interactiveDescription: "Explora ingresos, costos, margen bruto y desempeño comercial con los filtros interactivos.",
    openInteractive: "Abrir dashboard en Power BI",
    back: "Volver a proyectos",
    label: "CASO DE ESTUDIO 02 · ANÁLISIS COMERCIAL",
    titleStart: "Retail Sales", titleAccent: "Analytics",
    summary: "Análisis histórico de ventas, costos y rentabilidad comercial mediante PostgreSQL, SQL y Power BI. Del cálculo de métricas al dashboard de resultados.",
    note: "Caso de estudio de ventas históricas (2016–2021). Los importes corresponden a estimaciones calculadas con precios y costos de catálogo en USD.",
    metrics: [["US$55.76 M", "Ingresos estimados"], ["US$23.09 M", "Costos estimados"], ["US$32.66 M", "Margen bruto estimado"], ["58.58 %", "Margen bruto"]],
    metricNote: "Cifras redondeadas para visualización. La consulta SQL también validó 26,329 pedidos y 197,907 unidades.",
    contextLabel: "01 / CONTEXTO", contextTitle: "El problema y el objetivo",
    context: "Analizar ventas de múltiples productos y canales requiere reunir datos transaccionales y relacionarlos con productos, clientes y tiendas. Sin indicadores comparables es difícil identificar las categorías que aportan más ingresos o entender la rentabilidad.",
    goal: "Construir una solución analítica que permita explorar ingresos estimados, costos, margen bruto, categorías, productos, canal de venta y evolución temporal.",
    approachLabel: "02 / METODOLOGÍA", approachTitle: "Del registro de ventas al análisis",
    stages: [
      { title: "Preparación y validación de datos", text: "Organización de las tablas de ventas, productos, clientes y tiendas en PostgreSQL; revisión de claves, cantidades y fechas relevantes para los cálculos." },
      { title: "Consultas comerciales SQL", text: "Unión de ventas y productos con INNER JOIN y cálculo de ingresos y costos estimados por cantidad, precio y costo unitario en USD." },
      { title: "Modelo de datos", text: "Tabla de hechos clean_sales relacionada con las dimensiones de productos, clientes, tiendas y calendario mediante relaciones uno a muchos." },
      { title: "Visualización en Power BI", text: "Dashboard con indicadores de ingresos, costos y margen; filtros por año, categoría y canal; gráficos de categorías, productos, evolución mensual y canales." }
    ],
    evidenceLabel: "03 / EVIDENCIAS", evidenceTitle: "Evidencias del proceso",
    evidenceIntro: "Las capturas muestran el modelo de Power BI y una consulta ejecutada en PostgreSQL. Haz clic para ampliarlas.",
    evidence: [
      { src: "/images/retail/modelo-datos.png", title: "Modelo dimensional", detail: "Relaciones entre ventas, productos, clientes, tiendas y calendario.", alt: "Modelo de relaciones de Retail Sales Analytics en Power BI", width: 879, height: 698 },
      { src: "/images/retail/sql-resultados.png", title: "Consulta SQL y resultados", detail: "CTE, INNER JOIN y cálculos de ingresos, costos y márgenes validados en pgAdmin.", alt: "Consulta SQL de PostgreSQL y sus resultados de rentabilidad comercial", width: 872, height: 808 }
    ] as Evidence[],
    dashboardLabel: "04 / RESULTADO", dashboardTitle: "Dashboard final de Power BI",
    dashboardIntro: "El informe permite explorar ingresos, costos, margen y distribución comercial con filtros por año, categoría y canal. Por ahora está disponible como captura.",
    dashboardAlt: "Dashboard Retail Sales Analytics con KPI de ingresos, costos, margen y visualizaciones comerciales", expand: "Ver captura completa",
    embedTitle: "Retail Sales Analytics", embedBadge: "Dashboard interactivo",
    insightsLabel: "05 / RESULTADOS", insightsTitle: "Hallazgos principales",
    insights: [
      { value: "US$19.3 M", title: "Computers lidera por ingresos", text: "Es la categoría con mayor aporte a los ingresos estimados, seguida de Home Appliances con aproximadamente US$10.8 M." },
      { value: "79.55 %", title: "Predominan las tiendas físicas", text: "En el dashboard, el canal físico concentra cerca del 79.55 % de los ingresos estimados frente al 20.45 % online." },
      { value: "58.58 %", title: "Margen bruto estimado", text: "La diferencia entre ingresos y costos estimados representa US$32.66 M de margen bruto, según los cálculos del proyecto." },
      { value: "26,329", title: "Pedidos únicos validados", text: "La consulta SQL devuelve 26,329 pedidos y 197,907 unidades; los importes coinciden con los KPI del dashboard." }
    ],
    recommendTitle: "Oportunidades de análisis comercial",
    recommendations: ["Comparar márgenes por categoría, no solamente ingresos.", "Analizar diferencias de desempeño entre tiendas físicas y canal online.", "Explorar la concentración de ingresos en los productos más vendidos y sus tendencias temporales."],
    learningTitle: "Competencias demostradas", learningText: "Consultas SQL en PostgreSQL, validación de KPI, modelado dimensional, análisis de rentabilidad y comunicación de resultados mediante Power BI.",
    imageClose: "Cerrar vista ampliada", imageNext: "Imagen siguiente", imagePrev: "Imagen anterior"
  },
  en: {
    interactiveDescription: "Explore revenue, costs, gross margin, and commercial performance with interactive filters.",
    openInteractive: "Open dashboard in Power BI",
    back: "Back to projects", label: "CASE STUDY 02 · SALES ANALYTICS",
    titleStart: "Retail Sales", titleAccent: "Analytics",
    summary: "Historical sales, cost, and gross margin analysis with PostgreSQL, SQL, and Power BI, from metric calculations to the final dashboard.",
    note: "Historical sales case study (2016–2021). Amounts are estimates based on catalog prices and costs expressed in USD.",
    metrics: [["US$55.76M", "Estimated revenue"], ["US$23.09M", "Estimated costs"], ["US$32.66M", "Estimated gross profit"], ["58.58%", "Gross margin"]],
    metricNote: "Figures rounded for display. The SQL query also validated 26,329 orders and 197,907 units.",
    contextLabel: "01 / CONTEXT", contextTitle: "The business question and goal",
    context: "Understanding sales across products and channels requires connecting transactions to product, customer, and store data. Without comparable measures, finding the largest contributors and assessing profitability becomes difficult.",
    goal: "Build an analytics solution to explore estimated revenue, costs, gross margin, categories, products, sales channels, and trends over time.",
    approachLabel: "02 / METHOD", approachTitle: "From transactions to insights",
    stages: [
      { title: "Data preparation and validation", text: "Organized sales, products, customers, and stores in PostgreSQL, reviewing keys, quantities, and dates relevant to the calculations." },
      { title: "Commercial SQL calculations", text: "Joined sales and products with INNER JOIN and calculated estimated revenue and costs using quantities and unit prices/costs in USD." },
      { title: "Data modeling", text: "Linked the clean_sales fact table to product, customer, store, and calendar dimensions using one-to-many relationships." },
      { title: "Power BI reporting", text: "Dashboard featuring revenue, costs, and margin KPIs, slicers for year/category/channel, and charts for categories, products, monthly trends, and channels." }
    ],
    evidenceLabel: "03 / EVIDENCE", evidenceTitle: "Evidence of the workflow",
    evidenceIntro: "Screenshots of the Power BI data model and a PostgreSQL query with results. Select any image to enlarge it.",
    evidence: [
      { src: "/images/retail/modelo-datos.png", title: "Dimensional model", detail: "Relationships among sales, products, customers, stores, and calendar.", alt: "Retail Sales Analytics relationship model in Power BI", width: 879, height: 698 },
      { src: "/images/retail/sql-resultados.png", title: "SQL query and output", detail: "CTE, INNER JOIN, and revenue, cost, and margin calculations validated in pgAdmin.", alt: "PostgreSQL query with commercial profitability output", width: 872, height: 808 }
    ] as Evidence[],
    dashboardLabel: "04 / OUTCOME", dashboardTitle: "Final Power BI dashboard",
    dashboardIntro: "Explore revenue, costs, margins, and commercial distribution using year, category, and channel filters. A full screenshot is available for now.",
    dashboardAlt: "Retail Sales Analytics dashboard with revenue, cost, gross margin and commercial charts", expand: "View full screenshot",
    embedTitle: "Retail Sales Analytics", embedBadge: "Interactive dashboard",
    insightsLabel: "05 / FINDINGS", insightsTitle: "Key findings",
    insights: [
      { value: "US$19.3M", title: "Computers leads revenue", text: "Computers contributes the most estimated revenue, followed by Home Appliances at approximately US$10.8M." },
      { value: "79.55%", title: "Physical stores dominate", text: "Physical stores account for about 79.55% of estimated revenue, versus 20.45% from the online channel." },
      { value: "58.58%", title: "Estimated gross margin", text: "The estimated revenue-cost difference yields US$32.66M in gross profit according to the project's calculations." },
      { value: "26,329", title: "Validated unique orders", text: "The SQL query returns 26,329 orders and 197,907 units, and its monetary totals match the Power BI KPIs." }
    ],
    recommendTitle: "Commercial analysis opportunities", recommendations: ["Compare category margins, not only revenue.", "Investigate performance differences between physical and online channels.", "Explore revenue concentration among top products and trends over time."],
    learningTitle: "Skills demonstrated", learningText: "PostgreSQL SQL queries, KPI validation, dimensional modeling, profitability analysis, and communicating findings with Power BI.",
    imageClose: "Close enlarged image", imageNext: "Next image", imagePrev: "Previous image"
  }
};

const retailPowerBiUrl = "https://app.powerbi.com/view?r=eyJrIjoiNDM2YmRjOTYtMDQ0OC00MzRjLWJkYjAtNzBmMzUyNmQwOTEzIiwidCI6ImNjYjUwZjQzLTQwYTMtNDVkYy1iMWM1LTA4Yzc3Y2U4ZTVlYiIsImMiOjR9";

export default function RetailCaseStudy({ locale }: { locale: Locale }) {
  const t = translations[locale];
  const [active, setActive] = useState<number | null>(null);
  const allImages = [
    { src: "/images/retail/dashboard-final.png", title: t.dashboardTitle, alt: t.dashboardAlt, width: 1425, height: 798 },
    ...t.evidence.map(e => ({ src: e.src, title: e.title, alt: e.alt, width: e.width, height: e.height }))
  ];
  useEffect(() => {
    if (active === null) return;
    const keydown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setActive(null);
      if (event.key === "ArrowRight") setActive(i => i === null ? null : (i + 1) % allImages.length);
      if (event.key === "ArrowLeft") setActive(i => i === null ? null : (i - 1 + allImages.length) % allImages.length);
    };
    document.addEventListener("keydown", keydown);
    return () => document.removeEventListener("keydown", keydown);
  }, [active, allImages.length]);
  const shown = active === null ? null : allImages[active];
  return <article className="helpdesk-case retail-case">
    <Link href={`/${locale}/#projects`} className="back"><ArrowLeft size={16}/>{t.back}</Link>
    <header className="helpdesk-hero"><span className="helpdesk-kicker"><ChartColumnIncreasing size={16}/>{t.label}</span>
      <h1>{t.titleStart} <span>{t.titleAccent}</span></h1><p>{t.summary}</p>
      <div className="helpdesk-tech">{["PostgreSQL", "SQL", "Power BI"].map(x => <span key={x}>{x}</span>)}</div>
    </header>
    <div className="helpdesk-disclaimer"><Database size={19} aria-hidden="true"/><p>{t.note}</p></div>
    <div className="helpdesk-metrics retail-metrics">{t.metrics.map(m => <div key={m[1]}><strong>{m[0]}</strong><span>{m[1]}</span></div>)}</div>
    <p className="helpdesk-footnote">{t.metricNote}</p>
    <section className="helpdesk-section"><span className="helpdesk-overline">{t.contextLabel}</span><h2>{t.contextTitle}</h2><div className="helpdesk-context"><p>{t.context}</p><p>{t.goal}</p></div></section>
    <section className="helpdesk-section"><span className="helpdesk-overline">{t.approachLabel}</span><h2>{t.approachTitle}</h2><div className="helpdesk-steps">{t.stages.map((s,i) => <div className="helpdesk-step" key={s.title}><div className="helpdesk-step-number">0{i+1}</div><div><h3>{s.title}</h3><p>{s.text}</p></div></div>)}</div></section>
    <section className="helpdesk-section"><span className="helpdesk-overline">{t.evidenceLabel}</span><h2>{t.evidenceTitle}</h2><p className="helpdesk-section-intro">{t.evidenceIntro}</p>
      <div className="helpdesk-evidence-grid retail-evidence-grid">{t.evidence.map((e,i) => <button type="button" className="helpdesk-evidence" key={e.src} onClick={() => setActive(i+1)}><div className="helpdesk-evidence-image"><Image src={e.src} alt={e.alt} width={e.width} height={e.height} sizes="(max-width: 700px) 100vw, 40vw"/><span className="helpdesk-zoom"><Expand size={16}/></span></div><div className="helpdesk-evidence-text"><h3>{e.title}</h3><p>{e.detail}</p></div></button>)}</div>
    </section>
    <section className="helpdesk-section"><span className="helpdesk-overline">{t.dashboardLabel}</span><h2>{t.dashboardTitle}</h2><p className="helpdesk-section-intro">{t.dashboardIntro}</p>
      <button type="button" className="helpdesk-dashboard-shot" aria-label={t.expand} onClick={() => setActive(0)}><Image src="/images/retail/dashboard-final.png" alt={t.dashboardAlt} width={1425} height={798} sizes="(max-width: 800px) 100vw, 80vw"/><span><Expand size={17}/>{t.expand}</span></button>
      <div className="helpdesk-embed"><div className="helpdesk-embed-icon"><MonitorPlay size={28}/></div><div className="helpdesk-embed-body"><div className="helpdesk-embed-heading"><h3>{t.embedTitle}</h3><span>{t.embedBadge}</span></div><p>{t.interactiveDescription}</p><div className="powerbi-frame-wrap"><iframe src={retailPowerBiUrl} title={t.embedTitle} loading="lazy" allowFullScreen /></div><a className="powerbi-open-link" href={retailPowerBiUrl} target="_blank" rel="noopener noreferrer"><ExternalLink size={15}/>{t.openInteractive}</a></div></div>
    </section>
    <section className="helpdesk-section"><span className="helpdesk-overline">{t.insightsLabel}</span><h2>{t.insightsTitle}</h2><div className="helpdesk-insights">{t.insights.map(x => <div key={x.title}><span>{x.value}</span><h3>{x.title}</h3><p>{x.text}</p></div>)}</div>
      <div className="helpdesk-recommend"><h3>{t.recommendTitle}</h3><ul>{t.recommendations.map(x => <li key={x}>{x}</li>)}</ul></div><div className="helpdesk-learning"><h3>{t.learningTitle}</h3><p>{t.learningText}</p></div></section>
    {shown && <div className="helpdesk-lightbox" role="dialog" aria-modal="true" aria-label={shown.title}><button className="helpdesk-lightbox-bg" onClick={() => setActive(null)} aria-label={t.imageClose}/><div className="helpdesk-lightbox-content"><div className="helpdesk-lightbox-head"><strong>{shown.title}</strong><button type="button" onClick={() => setActive(null)} aria-label={t.imageClose}><X size={23}/></button></div><Image src={shown.src} alt={shown.alt} width={shown.width} height={shown.height} sizes="96vw"/><div className="helpdesk-lightbox-controls"><button type="button" onClick={() => setActive(i => i === null ? null : (i - 1 + allImages.length) % allImages.length)} aria-label={t.imagePrev}><ChevronLeft size={18}/></button><span>{(active ?? 0)+1} / {allImages.length}</span><button type="button" onClick={() => setActive(i => i === null ? null : (i + 1) % allImages.length)} aria-label={t.imageNext}><ChevronRight size={18}/></button></div></div></div>}
  </article>;
}
