import type { Metadata } from "next";
import { profileName, profileTitle, profileDescription, siteUrl } from "./site-info";
import "./globals.css";
import "./portfolio-v2.css";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: profileTitle,
  description: profileDescription,
  authors: [{ name: profileName, url: siteUrl }],
  // Only public pages explicitly opt into indexing; the legacy vault does not.
  robots: { index: false, follow: false },
};

export default function RootLayout({children}: Readonly<{children: React.ReactNode}>) {
  return <html lang="en"><body>{children}</body></html>;
}
