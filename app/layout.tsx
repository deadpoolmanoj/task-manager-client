'use client'

import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Toaster } from '@/components/ui/sonner'
import NavBar from "@/components/nav-bar";
import { useState } from "react";
import { AuthProvider } from './context/authContext'

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const [isDark, setIsDark] = useState<boolean>(true);

  return (
    <html
      lang="en"
      className={`h-full antialiased`}
    >
      <body className={`${isDark ? "dark" : ""} min-h-full flex flex-col`}>
        <AuthProvider>
          <>
            <NavBar isDark={isDark} themeToggle={setIsDark} />
            <Toaster position="top-right" />
            {children}
          </>
        </AuthProvider>
      </body>
    </html>
  );
}
