import type { Metadata } from "next";
import "./globals.css";
import "./portfolio-v2.css";

export const metadata: Metadata = {
  title: "Muhammad Hamdan Yaseen | Software QA & Full-Stack Developer",
  description: "Portfolio of Muhammad Hamdan Yaseen, Software QA engineer and full-stack developer based in Okara, Pakistan.",
  robots: { index: true, follow: true },
  authors: [{ name: "Muhammad Hamdan Yaseen" }],
  openGraph: { title: "Muhammad Hamdan Yaseen | Software QA & Full-Stack Developer", description: "Web development, API testing, automation and data validation.", type: "website" },
};

export default function RootLayout({children}: Readonly<{children: React.ReactNode}>) {
  return <html lang="en"><body>{children}</body></html>;
}
