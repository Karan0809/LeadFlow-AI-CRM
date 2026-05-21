import "./globals.css";

import { Inter } from "next/font/google";

import ReduxProvider from "@/redux/provider";

import AuthProvider from "@/components/AuthProvider";

import ThemeProvider from "@/components/ThemeProvider";

import { Toaster } from "react-hot-toast";

const inter = Inter({
  subsets: ["latin"],

  variable: "--font-inter",
});

export const metadata = {
  title: "LeadFlow AI",

  description: "AI CRM SaaS",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={inter.className}>
        <ReduxProvider>
          <AuthProvider>
            <ThemeProvider>
              {children}

              <Toaster position="top-right" />
            </ThemeProvider>
          </AuthProvider>
        </ReduxProvider>
      </body>
    </html>
  );
}
