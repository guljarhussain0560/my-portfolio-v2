import "./globals.css";
import { personalInfo } from "@/data/constants";

export const metadata = {
  title: `${personalInfo.name} | ${personalInfo.title}`,
  description: personalInfo.description,
  keywords:
    `${personalInfo.name}, ${personalInfo.title}, Backend Development, Agent Evaluation, Java, FastAPI, Spring Boot, Python, Portfolio`,
  authors: [{ name: personalInfo.name }],
  openGraph: {
    title: `${personalInfo.name} | ${personalInfo.title}`,
    description: personalInfo.description,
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
