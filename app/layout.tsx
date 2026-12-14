import type { Metadata } from "next";
import "@fontsource-variable/inter";
import "@fontsource-variable/inter-tight";
import "./globals.css";
import { ScrollTopAfterLogo } from "@/components/LogoLink";

export const metadata: Metadata = {
  title: "Mardova | Full-Stack Developer",
  description:
    "Portfolio of Mardova, a full-stack developer and Computer Science student building web platforms with AI features.",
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
