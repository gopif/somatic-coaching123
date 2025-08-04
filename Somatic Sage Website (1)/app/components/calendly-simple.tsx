"use client"

import type React from "react"

interface CalendlySimpleProps {
  url?: string
  children?: React.ReactNode
  className?: string
}

export default function CalendlySimple({
  url = "https://calendly.com/fichadiyagopi/1-1-connect",
  children,
  className = "",
}: CalendlySimpleProps) {
  const handleClick = () => {
    // Try to use Calendly popup if available
    if (typeof window !== "undefined" && window.Calendly) {
      window.Calendly.initPopupWidget({
        url: url,
        text: "Schedule time with me",
        color: "#C97B63",
        textColor: "#ffffff",
        branding: true,
      })
    } else {
      // Fallback: open in new tab
      window.open(url, "_blank", "noopener,noreferrer")
    }
  }

  return (
    <div onClick={handleClick} className={`cursor-pointer ${className}`}>
      {children}
    </div>
  )
}

// Load Calendly script globally
if (typeof window !== "undefined") {
  const script = document.createElement("script")
  script.src = "https://assets.calendly.com/assets/external/widget.js"
  script.async = true
  document.head.appendChild(script)
}
