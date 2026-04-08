import type { Metadata } from "next";
import localFont from "next/font/local";
import { ThemeProvider } from "@/components/ThemeProvider";
import "./globals.css";

const geistSans = localFont({
  src: "./fonts/GeistVF.woff",
  variable: "--font-manrope",
  weight: "100 900",
  display: "swap",
});

const geistMono = localFont({
  src: "./fonts/GeistMonoVF.woff",
  variable: "--font-ibm-mono",
  weight: "100 900",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Samyak Jain | Principal Software Engineer",
  description:
    "Premium portfolio of Samyak Jain, Principal Software Engineer specializing in distributed systems, cloud-native architecture, and high-performance backend platforms.",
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
      "Distributed systems engineer focused on cloud-native platforms, event-driven architecture, and measurable product impact.",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Samyak Jain | Principal Software Engineer",
    description:
      "Cloud-native backend engineer building resilient, scalable platforms with Java, Spring Boot, AWS, and Azure.",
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
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased`}>
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
