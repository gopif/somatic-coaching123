"use client"

import { useEffect, useRef } from "react"

interface CalendlyInlineProps {
  url?: string
  height?: string
  className?: string
}

export default function CalendlyInline({
  url = "https://calendly.com/gopi-somaticsagecoaching/call",
  height = "700px",
  className = "",
}: CalendlyInlineProps) {
  const calendlyRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    // Check if script already exists
    let script = document.querySelector(
      'script[src="https://assets.calendly.com/assets/external/widget.js"]',
    ) as HTMLScriptElement

    if (!script) {
      script = document.createElement("script")
      script.src = "https://assets.calendly.com/assets/external/widget.js"
      script.async = true
      document.head.appendChild(script)
    }

    const initWidget = () => {
      if (window.Calendly && calendlyRef.current) {
        window.Calendly.initInlineWidget({
          url: url,
          parentElement: calendlyRef.current,
          prefill: {},
          utm: {},
        })
      }
    }

    if (script.readyState === "complete" || window.Calendly) {
      initWidget()
    } else {
      script.onload = initWidget
    }

    return () => {
      // Cleanup
      if (calendlyRef.current) {
        calendlyRef.current.innerHTML = ""
      }
    }
  }, [url])

  return (
    <div ref={calendlyRef} className={`calendly-inline-widget ${className}`} style={{ minWidth: "320px", height }} />
  )
}
