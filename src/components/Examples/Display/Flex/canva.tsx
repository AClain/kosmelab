import { useMemo } from "react"

import { cn } from "@/lib/utils"

import { useDisplayFlexContext } from "./useContext"

const getItemBgColor = (idx: number) => {
  const colors = [
    "bg-red-50 text-red-700 dark:bg-red-950 dark:text-red-300",
    "bg-blue-50 text-blue-700 dark:bg-blue-950 dark:text-blue-300",
    "bg-green-50 text-green-700 dark:bg-green-950 dark:text-green-300",
    "bg-purple-50 text-purple-700 dark:bg-purple-950 dark:text-purple-300",
  ]
  return colors[idx % colors.length]
}

const directionMapping: Record<string, string> = {
  row: "flex-row",
  column: "flex-col",
  "row-reverse": "flex-row-reverse",
  "column-reverse": "flex-col-reverse",
}

const DisplayFlexCanva = () => {
  const { config } = useDisplayFlexContext()

  const gap = useMemo(() => {
    if (config.displayAbsoluteGaps) {
      return {
        rowGap: config.absoluteGaps.row,
        columnGap: config.absoluteGaps.col,
      }
    }

    return {
      gap: config.gap,
    }
  }, [config.displayAbsoluteGaps, config.absoluteGaps, config.gap])

  const alignmentStyles = {
    alignContent: config.alignContent,
    alignItems: config.alignItems,
    justifyContent: config.justifyContent,
    justifyItems: config.justifyItems,
  }

  return (
    <div
      className={cn(
        "flex h-200 w-full flex-wrap rounded-xl border border-slate-600 bg-slate-700 p-4",
        directionMapping[config.direction]
      )}
      style={{ ...gap, ...alignmentStyles }}
    >
      {Array.from({ length: config.itemCount }).map((_, idx) => (
        <div
          key={idx}
          className={cn(
            "grid h-12 w-12 place-items-center rounded-full",
            getItemBgColor(idx + 1)
          )}
        >
          {idx + 1}
        </div>
      ))}
    </div>
  )
}

export { DisplayFlexCanva }
