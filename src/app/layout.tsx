import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "ClaimIQ — Tax Credit Discovery Engine for Small Businesses",
  description: "Discover tax credits you're missing. Industry + State intelligence identifies $5K-$50K+ in unclaimed federal and state tax credits. $29/mo — not $200/hr for a CPA.",
  openGraph: {
    title: "ClaimIQ — Find the Tax Credits You're Missing",
    description: "Most small businesses miss $5K-$50K+ in tax credits every year. ClaimIQ's Industry + State wizard finds them in 2 minutes.",
    type: "website",
  },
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
