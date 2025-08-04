interface WatermarkBackgroundProps {
  opacity?: "subtle" | "medium" | "visible"
  size?: "small" | "medium" | "large"
  className?: string
}

export default function WatermarkBackground({
  opacity = "subtle",
  size = "small",
  className = "",
}: WatermarkBackgroundProps) {
  const getOpacity = () => {
    switch (opacity) {
      case "subtle":
        return "opacity-[0.015]"
      case "medium":
        return "opacity-[0.03]"
      case "visible":
        return "opacity-[0.05]"
      default:
        return "opacity-[0.015]"
    }
  }

  const getSize = () => {
    switch (size) {
      case "small":
        return "w-12 h-12"
      case "medium":
        return "w-16 h-16"
      case "large":
        return "w-20 h-20"
      default:
        return "w-12 h-12"
    }
  }

  // Create a grid pattern of logos
  const createPattern = () => {
    const logos = []
    const rows = 12
    const cols = 20

    for (let row = 0; row < rows; row++) {
      for (let col = 0; col < cols; col++) {
        const id = `${row}-${col}`
        const rotation = ((row + col) % 4) * 45 // Vary rotation every few logos

        logos.push(
          <div
            key={id}
            className={`absolute ${getSize()} ${getOpacity()}`}
            style={{
              left: `${(col * 8) % 100}%`,
              top: `${(row * 8) % 100}%`,
              transform: `rotate(${rotation}deg)`,
            }}
          >
            <div
              className="w-full h-full bg-[#A7B99C]"
              style={{
                maskImage: "url('/somatic-sage-logo.png')",
                maskSize: "contain",
                maskRepeat: "no-repeat",
                maskPosition: "center",
                WebkitMaskImage: "url('/somatic-sage-logo.png')",
                WebkitMaskSize: "contain",
                WebkitMaskRepeat: "no-repeat",
                WebkitMaskPosition: "center",
              }}
            />
          </div>,
        )
      }
    }
    return logos
  }

  return (
    <div className={`absolute inset-0 overflow-hidden pointer-events-none ${className}`}>
      <div className="relative w-full h-full">{createPattern()}</div>
    </div>
  )
}
