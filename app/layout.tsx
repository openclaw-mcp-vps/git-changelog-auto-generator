import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "ChangelogAI – Auto-generate changelogs from conventional commits",
  description: "Connect your GitHub repos, analyze conventional commits, and generate beautiful changelogs with semantic versioning. Export as markdown or integrate via webhook."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="93ff84c2-3b5f-4e0c-9497-64c998159e6c"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  );
}
