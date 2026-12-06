import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono, Space_Grotesk } from "next/font/google";
import "./globals.css";
import { MotionProvider } from "@/components/MotionProvider";
import { PROFILE } from "@/data/portfolio";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  display: "swap",
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://dharun-s-portfolio-beta.vercel.app";

export const viewport: Viewport = {
  themeColor: "#080D19",
  colorScheme: "dark",
};

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: PROFILE.title,
    template: "%s | Dharun Vignesh P S",
  },
  description:
    "Personal portfolio of Dharun Vignesh P S — B.E. Computer Science and Engineering (AI & ML) student at Dr. Mahalingam College of Engineering and Technology (Expected graduation: 2029), aspiring Machine Learning Engineer, Software Developer, and Space Technology enthusiast.",
  keywords: [
    "Dharun Vignesh P S",
    "Dharun Vignesh",
    "Computer Science and Engineering AI ML",
    "Machine Learning Portfolio",
    "Aspiring Machine Learning Engineer",
    "Software Engineer Portfolio",
    "Dr. Mahalingam College of Engineering and Technology",
    "Expected graduation 2029",
    "GATE 2028",
    "Space Technology",
    "Python FastAPI Flask Next.js",
  ],
  authors: [{ name: PROFILE.fullName, url: PROFILE.contacts.github }],
  creator: PROFILE.fullName,
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteUrl,
    siteName: "Dharun Vignesh P S — Portfolio",
    title: PROFILE.title,
    description:
      "CSE (AI & ML) student building practical ML & software projects, preparing for GATE 2028, and aiming to bridge AI with Aerospace & Space Technology.",
  },
  twitter: {
    card: "summary_large_image",
    title: PROFILE.title,
    description:
      "CSE (AI & ML) student | Aspiring Machine Learning & Software Engineer | Space Technology Explorer.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${spaceGrotesk.variable} ${jetbrainsMono.variable} dark`}
    >
      <body className="min-h-screen bg-[#080D19] text-white antialiased selection:bg-indigo-500/35 selection:text-white">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:rounded-lg focus:bg-cyan-500 focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-slate-950 focus:shadow-lg"
        >
          Skip to main content
        </a>
        <MotionProvider>{children}</MotionProvider>
      </body>
    </html>
  );
}
