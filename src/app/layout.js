import "./globals.css";

export const metadata = {
  title: "Guljar Hussain | Full Stack Developer & AI/ML Engineer",
  description:
    "Portfolio of Guljar Hussain – a passionate Full Stack Developer & AI/ML Engineer specializing in React, Spring Boot, Python, TensorFlow, and modern web technologies. B.Tech CSE student at Assam University.",
  keywords:
    "Guljar Hussain, Full Stack Developer, AI Engineer, ML Engineer, React, Next.js, Spring Boot, Python, Portfolio",
  authors: [{ name: "Guljar Hussain" }],
  openGraph: {
    title: "Guljar Hussain | Full Stack Developer & AI/ML Engineer",
    description:
      "Explore the portfolio of Guljar Hussain – building innovative web apps and AI solutions.",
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
