import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import SiteShell from "../components/SiteShell";
import Tracker from "../components/Tracker";

// The font of the whole website. To try another one, change the name here and in the import above.
const brandFont = Plus_Jakarta_Sans({ subsets: ["latin"], variable: "--font-brand" });

export const metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"),
  title: "Credence Regulatory | Global Business Compliance Partner",
  description:
    "Global business setup, trademark and IP, compliance, immigration, legal CA CS, trade and more for international businesses.",
  openGraph: {
    title: "Credence Regulatory",
    description: "Your trusted partner for cross-border business.",
    type: "website",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={`${brandFont.variable} font-sans antialiased`}>
        <Tracker />
        <SiteShell>{children}</SiteShell>
      </body>
    </html>
  );
}