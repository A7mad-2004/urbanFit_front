import type { Metadata } from "next";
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

export const metadata: Metadata = {
  // كل صفحة بتحط اسمها بس، والقالب بيضيف "| UrbanFit" بعده
  title: {
    default: "UrbanFit | متجر ملابس",
    template: "%s | UrbanFit",
  },
  description: "تسوق أحدث تشكيلات UrbanFit",
  openGraph: {
    title: "UrbanFit",
    description: "تسوق أحدث تشكيلات UrbanFit",
    url: "https://urbanfit-frontt.vercel.app",
    siteName: "UrbanFit",
    locale: "ar_AR",
    type: "website",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="ar"
      dir="rtl"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <head>
        <link
          rel="stylesheet"
          href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.0/css/all.min.css"
        />
      </head>
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
