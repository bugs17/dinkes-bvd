"use client"

import { Tooltip } from "@base-ui/react/tooltip"
import { cn } from "@/lib/utils"

export function AksiTooltipProvider({ children }) {
  return (
    <Tooltip.Provider delay={200} closeDelay={0}>
      {children}
    </Tooltip.Provider>
  )
}

export function AksiTooltip({ teks, children, side = "top", className }) {
  return (
    <Tooltip.Root>
      <Tooltip.Trigger render={<span className={cn("inline-flex", className)} />}>
        {children}
      </Tooltip.Trigger>
      <Tooltip.Portal>
        <Tooltip.Positioner side={side} sideOffset={6} className="z-50">
          <Tooltip.Popup
            className={cn(
              "border border-border bg-foreground px-2 py-1 text-xs text-background shadow-sm"
            )}
          >
            {teks}
          </Tooltip.Popup>
        </Tooltip.Positioner>
      </Tooltip.Portal>
    </Tooltip.Root>
  )
}
