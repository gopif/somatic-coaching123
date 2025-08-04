"use client"

import type React from "react"

interface SmoothScrollNavProps {
  children: React.ReactNode
  href: string
  className?: string
}

export default function SmoothScrollNav({ children, href, className = "" }: SmoothScrollNavProps) {
  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault()

    // Remove the # from href to get the target id
    const targetId = href.replace("#", "")
    const targetElement = document.getElementById(targetId)

    if (targetElement) {
      // Calculate offset for sticky header (adjust as needed)
      const headerOffset = 80
      const elementPosition = targetElement.getBoundingClientRect().top
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth",
      })

      // Update URL hash without triggering scroll
      window.history.pushState(null, "", href)
    }
  }

  return (
    <a href={href} onClick={handleClick} className={className}>
      {children}
    </a>
  )
}
