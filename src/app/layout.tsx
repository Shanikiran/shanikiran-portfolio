import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { MotionProvider } from "@/components/MotionProvider";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Shanikiran Nimbalkar — Java Full Stack Developer",
  description:
    "Portfolio of Shanikiran Nimbalkar, a Java Full Stack Developer specializing in Spring Boot, Angular, React, Kafka CDC pipelines, fintech security, microservices, and cloud-native delivery.",
  keywords: [
    "Shanikiran Nimbalkar",
    "Java Full Stack Developer",
    "Spring Boot",
    "Angular",
    "React",
    "Microservices",
    "Kafka",
    "Debezium",
    "Pune",
  ],
  authors: [{ name: "Shanikiran Nimbalkar" }],
  openGraph: {
    title: "Shanikiran Nimbalkar — Java Full Stack Developer",
    description:
      "Building scalable enterprise platforms with Java 8/17, Spring Boot, Angular, React, Kafka CDC, and Kubernetes.",
    type: "website",
    locale: "en_IN",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body
        className={`${geistSans.variable} ${geistMono.variable} min-h-screen bg-[#09090b] text-zinc-100 antialiased`}
      >
        <MotionProvider>{children}</MotionProvider>
      </body>
    </html>
  );
}
