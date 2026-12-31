import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Effects from "@/components/Effects";
import Preloader from "@/components/Preloader";

// Runs before the page paints so the saved theme never flashes.
const themeScript = `
try {
  var saved = localStorage.getItem("azam-theme");
  if (saved === "light") {
    document.documentElement.classList.remove("dark");
  } else {
    document.documentElement.classList.add("dark");
  }
} catch (error) {
  document.documentElement.classList.add("dark");
}
`;

export const metadata: Metadata = {
  title: "Azam Ali — Full Stack Web, AI & App Developer",
  description:
    "Portfolio of Azam Ali, a Full Stack Web, AI and App Developer from Okara, Pakistan. Next.js 16, React 19, Node.js, Express.js, React Native and AI development.",
  icons: {
    icon: "/favicon.svg",
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className="dark" suppressHydrationWarning>
      <body>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <Preloader />
        <Effects />
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
