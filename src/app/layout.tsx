import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Jay Kumar — Senior Software Engineer (Frontend & AI Systems)",
  description:
    "Portfolio of Jay Kumar, Senior Frontend & AI Software Engineer with 5+ years of experience building scalable Next.js applications, design systems, and Agentic AI / RAG workflows.",
  keywords: [
    "Jay Kumar Sahu",
    "Jay Kumar",
    "Senior Software Engineer",
    "Frontend Engineer",
    "AI Systems",
    "Next.js",
    "React",
    "TypeScript",
    "LangGraph",
    "LangChain",
    "RAG",
  ],
  openGraph: {
    title: "Jay Kumar — Senior Software Engineer (Frontend & AI Systems)",
    description:
      "Architecting scalable web platforms, design systems, and real-time Agentic AI interfaces using Next.js, React, and TypeScript.",
    type: "website",
  },
};

const themeScript = `(function(){try{var t=localStorage.getItem('theme');if(t==='light'){document.documentElement.classList.remove('dark');}else{document.documentElement.classList.add('dark');}}catch(e){document.documentElement.classList.add('dark');}})();`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} dark h-full antialiased`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="min-h-full flex flex-col bg-[var(--bg)] text-[var(--fg)]">
        {children}
      </body>
    </html>
  );
}
