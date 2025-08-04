"use client"

import type React from "react"

import { useState, useEffect } from "react"

interface CalendlyWidgetProps {
  trigger: React.ReactNode
  url?: string
}

export default function CalendlyWidget({
  trigger,
  url = "https://calendly.com/gopi-somaticsagecoaching/call",
}: CalendlyWidgetProps) {
  const [isOpen, setIsOpen] = useState(false)

  useEffect(() => {
    // Check if script already exists
    const existingScript = document.querySelector('script[src="https://assets.calendly.com/assets/external/widget.js"]')

    if (!existingScript) {
      const script = document.createElement("script")
      script.src = "https://assets.calendly.com/assets/external/widget.js"
      script.async = true
      document.head.appendChild(script)
    }

    return () => {
      // Cleanup on unmount
      const script = document.querySelector('script[src="https://assets.calendly.com/assets/external/widget.js"]')
      if (script) {
        document.head.removeChild(script)
      }
    }
  }, [])

  const openCalendly = () => {
    // Use Calendly's popup widget if available
    if (window.Calendly) {
      window.Calendly.initPopupWidget({
        url: url,
        text: "Schedule time with me",
        color: "#C97B63",
        textColor: "#ffffff",
        branding: true,
      })
    } else {
      // Fallback: open in new window
      window.open(url, "_blank", "width=800,height=600")
    }
  }

  return (
    <>
      <div onClick={openCalendly} className="cursor-pointer">
        {trigger}
      </div>
    </>
  )
}

// Extend Window interface for TypeScript
declare global {
  interface Window {
    Calendly: any
  }
}
