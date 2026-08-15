import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://manavdubey.in"),
  title: {
    default: "Manav Dubey",
    template: "%s — Manav Dubey"
  },
  description:
    "Thoughts, lessons, experiences, and things I've learned along the way.",
  openGraph: {
    title: "Manav Dubey",
    description:
      "Thoughts, lessons, experiences, and things I've learned along the way.",
    url: "https://manavdubey.in",
    siteName: "Manav Dubey",
    type: "website"
  }
};

export default function RootLayout({
  children
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <div className="site-shell">
          <div className="container">
            <header className="site-header">
              <Link className="brand" href="/">
                Manav Dubey
              </Link>
              <nav className="nav">
                <Link href="/thoughts">Thoughts</Link>
                <Link href="/about">About</Link>
              </nav>
            </header>
            {children}
            <footer className="site-footer">
              <span>© {new Date().getFullYear()} Manav Dubey</span>
              <span>just a small corner of the internet.</span>
            </footer>
          </div>
        </div>
      </body>
    </html>
  );
}