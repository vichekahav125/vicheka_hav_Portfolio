import "./globals.css";
import type { Metadata } from "next";
export const metadata: Metadata = { title: "Vicheka Hav | Junior Software Developer", description: "Portfolio of Vicheka Hav: Flutter developer and QA tester in Phnom Penh." };
export default function Layout({ children }: { children: React.ReactNode }) {
  return (<html lang="en" className="dark"><head>
    <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;600;800&display=swap" />
  </head><body>{children}</body></html>);
}
