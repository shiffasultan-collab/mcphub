import type { Metadata } from "next";
import { Geist } from "next/font/google";
import "./globals.css";

const geist = Geist({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "MCPHub — MCP Server Directory",
  description:
    "The best place to discover, compare, and install Model Context Protocol (MCP) servers. Compatible with Claude, GPT, Gemini, and local LLMs.",
  keywords: ["MCP", "Model Context Protocol", "MCP servers", "Claude tools", "AI agents"],
  openGraph: {
    title: "MCPHub — MCP Server Directory",
    description: "Discover and install MCP servers for Claude, GPT, Gemini and local models.",
    url: "https://mcphub.dev",
    siteName: "MCPHub",
    type: "website",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className={geist.className}>{children}</body>
    </html>
  );
}
