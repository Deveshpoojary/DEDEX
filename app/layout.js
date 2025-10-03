import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
// import { ThemeProvider } from "@/components/theme-provider"
import Navigation from "./components/Navigation"

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "DEDEX - Decentralized Exchange",
  description: "Modern Web3 crypto exchange with pixel-perfect design",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${geistSans.variable} ${geistMono.variable} text-white min-h-screen`}>
        {/* <ThemeProvider attribute="class" defaultTheme="dark" enableSystem> */}
          <Navigation />
          <main className="container mx-auto px-4 py-8">{children}</main>
        {/* </ThemeProvider> */}
      </body>
    </html>
  );
}
