import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import { ThemeProvider } from "@/components/ThemeProvider";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const jetbrains = JetBrains_Mono({
  variable: "--font-jetbrains",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Samyak Jain | Principal Software Engineer",
  description:
    "Portfolio of Samyak Jain — Principal Software Engineer specializing in Java Full Stack, Cloud-Native, and Distributed Systems. 5+ years of experience building scalable enterprise platforms.",
  keywords: [
    "Samyak Jain",
    "Principal Software Engineer",
    "Java",
    "Spring Boot",
    "Cloud-Native",
    "AWS",
    "Microservices",
    "Distributed Systems",
    "Backend Engineer",
    "Full Stack Developer",
  ],
  authors: [{ name: "Samyak Jain" }],
  openGraph: {
    title: "Samyak Jain | Principal Software Engineer",
    description:
      "Principal Software Engineer specializing in Java Full Stack, Cloud-Native, and Distributed Systems.",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Samyak Jain | Principal Software Engineer",
    description:
      "Principal Software Engineer specializing in Java Full Stack, Cloud-Native, and Distributed Systems.",
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${inter.variable} ${jetbrains.variable} antialiased`}>
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
