interface SimpleWatermarkProps {
  variant?: "sage" | "clay" | "indigo"
  intensity?: "light" | "medium"
  className?: string
}

export default function SimpleWatermark({
  variant = "sage",
  intensity = "light",
  className = "",
}: SimpleWatermarkProps) {
  const getColor = () => {
    switch (variant) {
      case "sage":
        return "#A7B99C"
      case "clay":
        return "#C97B63"
      case "indigo":
        return "#33305B"
      default:
        return "#A7B99C"
    }
  }

  const getOpacity = () => {
    switch (intensity) {
      case "light":
        return "0.02"
      case "medium":
        return "0.04"
      default:
        return "0.02"
    }
  }

  return (
    <div
      className={`absolute inset-0 pointer-events-none ${className}`}
      style={{
        backgroundImage: "url('/somatic-sage-logo.png')",
        backgroundSize: "60px 60px",
        backgroundRepeat: "repeat",
        backgroundPosition: "0 0, 30px 30px",
        opacity: getOpacity(),
        filter: `brightness(0) saturate(100%) invert(${variant === "sage" ? "69" : variant === "clay" ? "55" : "27"}%) sepia(${variant === "sage" ? "13" : variant === "clay" ? "35" : "8"}%) saturate(${variant === "sage" ? "1015" : variant === "clay" ? "456" : "1810"}%) hue-rotate(${variant === "sage" ? "68" : variant === "clay" ? "334" : "202"}deg) brightness(${variant === "sage" ? "91" : variant === "clay" ? "91" : "95"}%) contrast(${variant === "sage" ? "87" : variant === "clay" ? "86" : "89"}%)`,
      }}
    />
  )
}
