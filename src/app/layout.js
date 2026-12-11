import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "Studybz",
  description: "Studybzr — a modern study platform for learning, revision, and academic success.",
  keywords: ["Studybzr", "study", "learning", "revision", "education", "courses"],
  authors: [{ name: "Talha Abdullah Bangyal", url: "https://dameosai.com" }],
  creator: "Talha Abdullah Bangyal",
  publisher: "DameosAI",
  icons: {
    icon: "/logo/studybzr-favicon.jpg",
    shortcut: "/logo/studybzr-favicon.jpg",
    apple: "/logo/studybzr-favicon.jpg",
  },
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[#f4f6f4] dark:bg-[#0f1412] text-gray-900 dark:text-gray-100 antialiased">
        {children}
      </body>
    </html>
  );
}
