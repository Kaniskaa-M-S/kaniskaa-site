import "./globals.css"
import type { Metadata } from "next"
import { Raleway, DM_Sans } from "next/font/google"

const raleway = Raleway({ subsets: ["latin"], weight: ["700"], variable: "--font-raleway" })
const dmSans  = DM_Sans({ subsets: ["latin"], weight: ["400","500"], variable: "--font-dm-sans" })

export const metadata: Metadata = {
  title: "Kaniskaa Mohan Sangeetha",
  description: "Personal website",
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${raleway.variable} ${dmSans.variable}`}>
      <body>{children}</body>
    </html>
  )
}
