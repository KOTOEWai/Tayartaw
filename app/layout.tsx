import type React from "react"
import type { Metadata } from "next"


import { Header } from "@/components/header"
import "./globals.css"
import { ThemeProvider } from "next-themes";

export const metadata: Metadata = {
  title: "Sayadaw Dr. Ashin Nanda Malabhiwansa - Buddhist Teachings",
  description:
    "Explore sacred sermons and profound Buddhist teachings from Rector Sayadaw Dr. Ashin Nanda Malabhiwansa (Ph.D.)",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`font-sans antialiased`}>
         <ThemeProvider attribute="class" defaultTheme="system" enableSystem><Header /></ThemeProvider>
        
         <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
          {children}
        </ThemeProvider>
      </body>
    </html>
  )
}