import type { Locale } from "./content";

// Approved original CVs, selected by the active website language.
export const cvDocuments: Record<Locale, string> = {
  es: "/cv/CV_Pedro_Aroni_ES.pdf",
  en: "/cv/CV_Pedro_Aroni_EN.pdf",
};

export const professional = {
  es: {
    intro: "Estudiante del X ciclo de Ingeniería de Sistemas de la UNFV, con experiencia en consultas SQL, gestión de información y reportes en Excel. Desarrollo proyectos de análisis de datos con PostgreSQL, Power BI, Power Query y DAX.",
    download: "Descargar CV",
    aboutParagraphs: [
      "Soy estudiante del X ciclo de Ingeniería de Sistemas de la Universidad Nacional Federico Villarreal (UNFV), con interés en el análisis de datos y Business Intelligence.",
      "Durante mis prácticas preprofesionales en la Municipalidad Distrital de Carabayllo adquirí experiencia en consultas SQL, actualización de información en bases de datos institucionales, elaboración de reportes en Excel y seguimiento de registros de soporte TI.",
      "Para fortalecer mis habilidades analíticas, desarrollé dos proyectos de portafolio: IT Support Helpdesk Analytics y Retail Sales Analytics, aplicando preparación de datos, modelado dimensional, consultas SQL y visualización de indicadores mediante Power BI.",
      "Actualmente busco una oportunidad como Analista de Datos Junior, preferiblemente en modalidad remota.",
    ],
    focusTitle: "Enfoque profesional",
    responsibilitiesTitle: "Responsabilidades",
    languageItems: [{name: "Español", level: "Nativo"}, {name: "Inglés", level: "Intermedio, con nivel intermedio completado en ICPNA."}],
    skills: "Habilidades técnicas",
    skillGroups: [
      { title: "SQL y bases de datos", items: ["SQL: JOIN, GROUP BY, subconsultas, consultas analíticas y validación de datos.", "PostgreSQL: consultas, agregaciones y análisis de información."] },
      { title: "Business Intelligence", items: ["Power BI: dashboards, indicadores KPI y modelado dimensional.", "Power Query: limpieza, transformación y preparación de datos.", "DAX: medidas para indicadores y análisis de tendencias."] },
      { title: "Excel", items: ["Tablas dinámicas, gráficos y reportes.", "Organización y análisis de información."] },
    ],
    employer: "Municipalidad Distrital de Carabayllo",
    job: "Practicante preprofesional de Soporte TI",
    department: "Subgerencia de Tecnología de la Información y Estadística",
    employmentDates: "Abril de 2026 – octubre de 2026",
    responsibilities: [
      "Realicé consultas SQL y actualicé información en bases de datos institucionales y en el portal web.",
      "Elaboré reportes en Excel para organizar y analizar información y apoyar el seguimiento de indicadores.",
      "Actualicé registros de inventario tecnológico.",
      "Gestioné el registro, seguimiento y cierre de tickets de soporte.",
      "Brindé soporte a equipos informáticos.",
    ],
    educationDates: "2022 – Actualidad · X ciclo",
    graduation: "Egreso estimado: diciembre de 2026",
    certifications: "Certificaciones",
    certificateGroups: [
      { title: "Universidad Nacional de Ingeniería (UNI) — 2025", items: ["Power BI Básico", "Power BI Intermedio", "SQL Básico", "SQL Intermedio"] },
      { title: "CTIC UNI — 2026", items: ["Análisis de Datos con Excel", "Inteligencia de Negocios con Excel"] },
    ],
    languages: "Idiomas",
    languageDetails: "Español: nativo. Inglés: intermedio, con nivel intermedio completado en ICPNA.",
    location: "Lima, Perú",
    contactText: "Busco oportunidades como Analista de Datos Junior, preferiblemente en modalidad remota. Puedes contactarme por correo electrónico.",
  },
  en: {
    intro: "Tenth-semester Systems Engineering student at UNFV, with experience in SQL queries, information management, and Excel reporting. I develop data analysis projects using PostgreSQL, Power BI, Power Query, and DAX.",
    download: "Download CV",
    aboutParagraphs: [
      "I am a tenth-semester Systems Engineering student at Universidad Nacional Federico Villarreal (UNFV), interested in data analysis and Business Intelligence.",
      "During my pre-professional internship at Municipalidad Distrital de Carabayllo, I gained experience writing SQL queries, updating institutional databases, preparing Excel reports, and tracking IT support records.",
      "To strengthen my analytical skills, I developed two portfolio projects: IT Support Helpdesk Analytics and Retail Sales Analytics, applying data preparation, dimensional modeling, SQL queries, and KPI visualization in Power BI.",
      "I am currently seeking a Junior Data Analyst opportunity, preferably in a remote role.",
    ],
    focusTitle: "Professional focus",
    responsibilitiesTitle: "Responsibilities",
    languageItems: [{name: "Spanish", level: "Native"}, {name: "English", level: "Intermediate; completed the intermediate level at ICPNA."}],
    skills: "Technical skills",
    skillGroups: [
      { title: "SQL and databases", items: ["SQL: JOIN, GROUP BY, subqueries, analytical queries, and data validation.", "PostgreSQL: queries, aggregations, and information analysis."] },
      { title: "Business Intelligence", items: ["Power BI: dashboards, KPIs, and dimensional modeling.", "Power Query: data cleaning, transformation, and preparation.", "DAX: measures for KPIs and trend analysis."] },
      { title: "Excel", items: ["Pivot tables, charts, and reports.", "Information organization and analysis."] },
    ],
    employer: "Municipalidad Distrital de Carabayllo",
    job: "Pre-professional IT Support Intern",
    department: "Subgerencia de Tecnología de la Información y Estadística (Information Technology and Statistics Division)",
    employmentDates: "April 2026 – October 2026",
    responsibilities: [
      "Wrote SQL queries and updated information in institutional databases and on the website.",
      "Prepared Excel reports to organize and analyze information and support indicator tracking.",
      "Updated IT inventory records.",
      "Managed the logging, tracking, and closure of support tickets.",
      "Provided computer equipment support.",
    ],
    educationDates: "2022 – Present · Tenth semester",
    graduation: "Expected graduation: December 2026",
    certifications: "Certifications",
    certificateGroups: [
      { title: "Universidad Nacional de Ingeniería (UNI) — 2025", items: ["Basic Power BI", "Intermediate Power BI", "Basic SQL", "Intermediate SQL"] },
      { title: "CTIC UNI — 2026", items: ["Data Analysis with Excel", "Business Intelligence with Excel"] },
    ],
    languages: "Languages",
    languageDetails: "Spanish: native. English: intermediate; completed the intermediate level at ICPNA.",
    location: "Lima, Peru",
    contactText: "I am seeking Junior Data Analyst opportunities, preferably remote. You can reach me by email.",
  },
} as const;
