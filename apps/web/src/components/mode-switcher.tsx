import { useMetaColor } from "@/hooks/use-meta-color"

import { useTheme } from "next-themes"
import * as React from "react"

import { Button } from "./ui/button"
import { Icons } from "./icons"

export function ModeSwitcher() {
  const { setTheme, resolvedTheme } = useTheme()
  const { setMetaColor, metaColor } = useMetaColor()

  React.useEffect(() => {
    setMetaColor(metaColor)
  }, [metaColor, setMetaColor])

  const toggleTheme = React.useCallback(() => {
    setTheme(resolvedTheme === "dark" ? "light" : "dark")
  }, [resolvedTheme, setTheme])

  return (
    <Button
      variant="ghost"
      size="icon"
      className="group/toggle extend-touch-target size-4"
      onClick={toggleTheme}
      title="Toggle theme"
    >
      <Icons.DarkLight className="size-4.5" />
      <span className="sr-only">Toggle theme</span>
    </Button>
  )
}
