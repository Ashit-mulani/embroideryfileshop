import { Suspense } from "react";
import type { Metadata } from "next";
import { Geist, Geist_Mono, Inter } from "next/font/google";
import "./globals.css";
import ReduxProvider from "@/lib/providers/redux-provider";
import QueryProvider from "@/lib/providers/query-provider";
import AdminBodyTheme from "./custom-admin-theme";
import AppRouterNProgress, { ProgressProvider } from "@/hooks/use-jsLoader";
import { name } from "@/utils/const";

const inter = Inter({ subsets: ["latin"], variable: "--font-sans" });

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: `${name}`,
  description: "Browse and download premium digital designs for embroidery and printing. High-quality, machine-ready files for your next creative project. Instant access to the best patterns and logos.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={inter.variable} suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin=""
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:ital,opsz,wght@0,14..32,100..900;1,14..32,100..900&family=Lobster&family=Pacifico&family=Plus+Jakarta+Sans:ital,wght@0,200..800;1,200..800&family=Poppins:ital,wght@0,100;0,200;0,300;0,400;0,500;0,600;0,700;0,800;0,900;1,100;1,200;1,300;1,400;1,500;1,600;1,700;1,800;1,900&family=Roboto:ital,wght@0,100..900;1,100..900&family=Stack+Sans+Notch:wght@200..700&display=swap"
          rel="stylesheet"
        />
        <link rel="icon" href="/logo-bg.png" sizes="any" />
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
        suppressHydrationWarning
      >
        <ProgressProvider>
          <ReduxProvider>
            <QueryProvider>{children}</QueryProvider>
            <Suspense fallback={null}>
              <AppRouterNProgress />
            </Suspense>
            <AdminBodyTheme />
          </ReduxProvider>
        </ProgressProvider>
      </body>
    </html>
  );
}
