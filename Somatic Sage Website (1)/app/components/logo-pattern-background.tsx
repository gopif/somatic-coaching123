interface LogoPatternBackgroundProps {
  variant?: "sage" | "clay" | "rose" | "indigo" | "neutral"
  intensity?: "ultra-light" | "light" | "medium"
  size?: "small" | "medium" | "large"
  className?: string
}

export default function LogoPatternBackground({
  variant = "sage",
  intensity = "ultra-light",
  size = "medium",
  className = "",
}: LogoPatternBackgroundProps) {
  const getOpacity = () => {
    switch (intensity) {
      case "ultra-light":
        return "0.015"
      case "light":
        return "0.025"
      case "medium":
        return "0.04"
      default:
        return "0.015"
    }
  }

  const getSize = () => {
    switch (size) {
      case "small":
        return "40px 40px"
      case "medium":
        return "60px 60px"
      case "large":
        return "80px 80px"
      default:
        return "60px 60px"
    }
  }

  const getColorFilter = () => {
    switch (variant) {
      case "sage":
        return "brightness(0) saturate(100%) invert(69%) sepia(13%) saturate(1015%) hue-rotate(68deg) brightness(91%) contrast(87%)" // #A7B99C
      case "clay":
        return "brightness(0) saturate(100%) invert(55%) sepia(35%) saturate(456%) hue-rotate(334deg) brightness(91%) contrast(86%)" // #C97B63
      case "rose":
        return "brightness(0) saturate(100%) invert(93%) sepia(12%) saturate(463%) hue-rotate(314deg) brightness(98%) contrast(92%)" // #F2E3DC
      case "indigo":
        return "brightness(0) saturate(100%) invert(27%) sepia(8%) saturate(1810%) hue-rotate(202deg) brightness(95%) contrast(89%)" // #33305B
      case "neutral":
        return "brightness(0) saturate(100%) invert(85%) sepia(5%) saturate(629%) hue-rotate(314deg) brightness(95%) contrast(88%)" // #E6D6C0
      default:
        return "brightness(0) saturate(100%) invert(69%) sepia(13%) saturate(1015%) hue-rotate(68deg) brightness(91%) contrast(87%)"
    }
  }

  return (
    <div
      className={`absolute inset-0 pointer-events-none ${className}`}
      style={{
        backgroundImage: "url('/somatic-sage-logo.png')",
        backgroundSize: getSize(),
        backgroundRepeat: "repeat",
        backgroundPosition: "0 0",
        opacity: getOpacity(),
        filter: getColorFilter(),
        zIndex: 1,
      }}
    />
  )
}
