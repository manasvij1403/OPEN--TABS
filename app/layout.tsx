import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Open Tabs — Worth Closing 99 Others.",
  description:
    "India's top business fests, case competitions, hackathons and career opportunities—organised month by month in one calendar.",
  openGraph: {
    title: "Open Tabs — Worth Closing 99 Others.",
    description:
      "India's top business fests, case competitions, hackathons and career opportunities—organised month by month in one calendar.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="font-body antialiased">{children}</body>
    </html>
  );
}
