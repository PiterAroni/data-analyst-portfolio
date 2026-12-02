import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata = {
  title: "Pedro Aroni | Data Analyst Portfolio",
  description: "Data analytics portfolio: SQL, PostgreSQL, Power BI, Excel, Power Query and DAX. Synthetic IT Helpdesk and Retail case studies.",
};
export default function RootLayout({ children }: Readonly<{children: React.ReactNode}>) {
  return <html lang="es" suppressHydrationWarning><body>{children}</body></html>;
}
