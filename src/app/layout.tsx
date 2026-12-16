import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Judo Joel Singh — Developer & Builder",
  description: "Portfolio of Judo Joel Singh. Engineering student, developer and builder of useful software.",
  openGraph: {
    title: "Judo Joel Singh — I build things.",
    description: "Projects, experiments and evidence of actual engineering.",
    type: "website"
  }
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
