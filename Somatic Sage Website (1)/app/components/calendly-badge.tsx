"use client"

import { useEffect } from "react"
import { Calendar } from "lucide-react"

interface CalendlyBadgeProps {
  url?: string
  text?: string
}

export default function CalendlyBadge({
  url = "https://calendly.com/gopi-somaticsagecoaching/call",
  text = "Schedule time with me",
}: CalendlyBadgeProps) {
  useEffect(() => {
    // Load Calendly badge widget script
    const script = document.createElement("script")
    script.src = "https://assets.calendly.com/assets/external/widget.js"
    script.async = true

    script.onload = () => {
      if (window.Calendly) {
        window.Calendly.initBadgeWidget({
          url: url,
          text: text,
          color: "#C97B63",
          textColor: "#ffffff",
          branding: true,
        })
      }
    }

    document.head.appendChild(script)

    return () => {
      // Cleanup
      const existingScript = document.querySelector(
        'script[src="https://assets.calendly.com/assets/external/widget.js"]',
      )
      if (existingScript) {
        document.head.removeChild(existingScript)
      }
    }
  }, [url, text])

  return (
    <div className="fixed bottom-6 right-6 z-50">
      <div className="calendly-badge-widget bg-[#C97B63] text-white px-4 py-2 rounded-full shadow-lg flex items-center space-x-2 cursor-pointer hover:bg-[#C97B63]/90 transition-colors">
        <Calendar className="w-4 h-4" />
        <span className="text-sm font-medium">{text}</span>
      </div>
    </div>
  )
}
