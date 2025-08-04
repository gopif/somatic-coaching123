import type React from "react"
import type { Metadata } from "next"
import { Inter } from "next/font/google"
import "./globals.css"

const inter = Inter({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "Somatic Sage - Regulate. Heal. Expand.",
  description:
    "Empowering high-functioning individuals to regulate their nervous systems, heal trauma responses, and expand awareness through neuroscience-informed, somatic, and mindfulness-based coaching.",
  keywords: "somatic coaching, trauma healing, nervous system regulation, mindfulness, neuroscience, embodiment",
  authors: [{ name: "Somatic Sage" }],
  openGraph: {
    title: "Somatic Sage - Regulate. Heal. Expand.",
    description:
      "Empowering high-functioning individuals through neuroscience-informed, somatic, and mindfulness-based coaching.",
    type: "website",
  },
    generator: 'v0.dev'
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={inter.className}>{children}</body>
    </html>
  )
}
