import { Moon, Sun } from "lucide-react"

import { Button } from "@/components/ui/button"

export function ModeToggle() {
  return (
    <Button
      variant="neutral"
      size="icon"
      aria-label="toggle theme"
      onClick={() => document.documentElement.classList.toggle("dark")}
    >
      <Moon className="dark:hidden" />
      <Sun className="hidden dark:block" />
    </Button>
  )
}
