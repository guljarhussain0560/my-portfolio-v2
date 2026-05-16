import "./globals.css";
import { personalInfo } from "@/data/constants";

export const metadata = {
  title: `${personalInfo.name} | ${personalInfo.title}`,
  description: personalInfo.description,
  keywords:
    `${personalInfo.name}, Full Stack Developer, AI Engineer, ML Engineer, React, Next.js, Spring Boot, Python, Portfolio`,
  authors: [{ name: personalInfo.name }],
  openGraph: {
    title: `${personalInfo.name} | ${personalInfo.title}`,
    description:
      `Explore the portfolio of ${personalInfo.name} – building innovative web apps and AI solutions.`,
    type: "website",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
