import type { Metadata } from "next";
import "@fontsource-variable/inter";
import "@fontsource-variable/inter-tight";
import "./globals.css";
import { ScrollTopAfterLogo } from "@/components/LogoLink";

export const metadata: Metadata = {
  title: "Mardova | AI & Big Data and Technological Literacy",
  description:
    "Portfolio of Mardova, a Computer Science student working on AI, big data, and technological literacy, building platforms with AI features.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" data-scroll-behavior="smooth">
      <body>
        <ScrollTopAfterLogo />
        {children}
      </body>
    </html>
  );
}
