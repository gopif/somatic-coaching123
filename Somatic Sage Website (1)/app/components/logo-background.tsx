import Image from "next/image"

interface LogoBackgroundProps {
  variant?: "light" | "medium" | "dark"
  density?: "sparse" | "medium" | "dense"
  className?: string
}

export default function LogoBackground({ variant = "light", density = "medium", className = "" }: LogoBackgroundProps) {
  const getOpacity = () => {
    switch (variant) {
      case "light":
        return "opacity-[0.02]"
      case "medium":
        return "opacity-[0.04]"
      case "dark":
        return "opacity-[0.06]"
      default:
        return "opacity-[0.02]"
    }
  }

  const getLogoCount = () => {
    switch (density) {
      case "sparse":
        return 8
      case "medium":
        return 15
      case "dense":
        return 25
      default:
        return 15
    }
  }

  const getColorFilter = () => {
    switch (variant) {
      case "light":
        return "brightness(0) saturate(100%) invert(69%) sepia(13%) saturate(1015%) hue-rotate(68deg) brightness(91%) contrast(87%)" // Sage
      case "medium":
        return "brightness(0) saturate(100%) invert(55%) sepia(35%) saturate(456%) hue-rotate(334deg) brightness(91%) contrast(86%)" // Clay
      case "dark":
        return "brightness(0) saturate(100%) invert(27%) sepia(8%) saturate(1810%) hue-rotate(202deg) brightness(95%) contrast(89%)" // Indigo
      default:
        return "brightness(0) saturate(100%) invert(69%) sepia(13%) saturate(1015%) hue-rotate(68deg) brightness(91%) contrast(87%)"
    }
  }

  const logoPositions = Array.from({ length: getLogoCount() }, (_, i) => ({
    id: i,
    left: `${(i * 37 + 10) % 90}%`,
    top: `${(i * 23 + 5) % 90}%`,
    rotation: (i * 45) % 360,
    scale: 0.4 + (i % 3) * 0.2,
  }))

  return (
    <div className={`absolute inset-0 overflow-hidden pointer-events-none ${className}`}>
      <div className="relative w-full h-full">
        {logoPositions.map((logo) => (
          <div
            key={logo.id}
            className={`absolute w-16 h-16 ${getOpacity()}`}
            style={{
              left: logo.left,
              top: logo.top,
              transform: `rotate(${logo.rotation}deg) scale(${logo.scale})`,
            }}
          >
            <Image
              src="/somatic-sage-logo.png"
              alt=""
              width={64}
              height={64}
              className="w-full h-full object-contain"
              style={{ filter: getColorFilter() }}
            />
          </div>
        ))}
      </div>
    </div>
  )
}
