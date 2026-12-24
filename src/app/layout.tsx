import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Abdulkareem Dandal - Full-Stack Software Engineer",
  description: "Portfolio of Abdulkareem Dandal, a full-stack software engineer working in TypeScript, Angular, Vue, React and Node.js, who builds MCP servers that connect AI assistants to live business data.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        {children}
      </body>
    </html>
  );
}
