import {
  IconArrowAutofitContentFilled,
  IconArrowAutofitWidthFilled,
  IconRefresh,
} from "@tabler/icons-react"

import { Href } from "@/components/Href"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible"
import { Field, FieldGroup, FieldLabel } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
  InputGroupText,
} from "@/components/ui/input-group"
import { Kbd } from "@/components/ui/kbd"

import { useDisplayFlexContext } from "../useContext"

const GapsModule = () => {
  const { config, setConfig } = useDisplayFlexContext()

  const handleDisplayChange = (displayAbsoluteGaps: boolean) => {
    setConfig((prev) => ({ ...prev, displayAbsoluteGaps }))
  }

  const handleGapChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const value = parseInt(event.target.value, 10)
    if (!isNaN(value)) {
      const clampedValue = Math.max(0, Math.min(50, value))
      setConfig((prev) => ({ ...prev, gap: clampedValue }))
    } else if (event.target.value === "") {
      setConfig((prev) => ({ ...prev, gap: 0 }))
    }
  }

  const handleInputKeyDown = (event: React.KeyboardEvent<HTMLInputElement>) => {
    let multiplier = 1

    if (event.ctrlKey) {
      multiplier = 10
    }

    const computedValue = 1 * multiplier

    if (event.key === "ArrowUp") {
      const newValue = config.gap + computedValue
      if (newValue >= 50) {
        setConfig((prev) => ({ ...prev, gap: 50 }))
        return
      }
      setConfig((prev) => ({ ...prev, gap: prev.gap + computedValue }))
    } else if (event.key === "ArrowDown") {
      setConfig((prev) => ({ ...prev, gap: prev.gap - computedValue }))
    }
  }

  const handleAbsoluteGapChange = (
    event: React.ChangeEvent<HTMLInputElement>,
    type: "row" | "col"
  ) => {
    const value = parseInt(event.target.value, 10)
    if (!isNaN(value)) {
      const clampedValue = Math.max(0, Math.min(50, value))
      setConfig((prev) => {
        return {
          ...prev,
          absoluteGaps: {
            ...prev.absoluteGaps,
            [type]: clampedValue,
          },
        }
      })
    } else if (event.target.value === "") {
      setConfig((prev) => {
        return {
          ...prev,
          absoluteGaps: {
            ...prev.absoluteGaps,
            [type]: 0,
          },
        }
      })
    }
  }

  const refresh = () => {
    setConfig((prev) => {
      return {
        ...prev,
        gap: 10,
        absoluteGaps: {
          row: 5,
          col: 5,
        },
      }
    })
  }

  return (
    <Card className="relative mx-auto w-full" size="sm">
      <Button
        className="absolute top-3 right-3 hover:cursor-pointer"
        variant="outline"
        size="icon"
        onClick={refresh}
      >
        <IconRefresh />
      </Button>

      <CardHeader>
        <CardTitle>Gap</CardTitle>
        <CardDescription>
          Set the
          <Href href="https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/gap">
            <Kbd>gap</Kbd>
          </Href>
          (or <Kbd>column-gap</Kbd> / <Kbd>row-gap</Kbd>) property.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Collapsible
          open={config.displayAbsoluteGaps}
          onOpenChange={handleDisplayChange}
          className="flex items-start gap-2"
        >
          <FieldGroup className="grid w-full grid-cols-2 gap-2">
            <Field>
              <FieldLabel htmlFor="radius-x" className="sr-only">
                gap
              </FieldLabel>
              <InputGroup>
                <InputGroupInput
                  id="radius"
                  placeholder="0"
                  value={config.gap}
                  onChange={handleGapChange}
                  onKeyDown={handleInputKeyDown}
                  disabled={config.displayAbsoluteGaps}
                />
                <InputGroupAddon align="inline-end">
                  <InputGroupText>px</InputGroupText>
                </InputGroupAddon>
              </InputGroup>
            </Field>
            <CollapsibleContent className="col-span-full grid grid-cols-subgrid gap-2">
              <Field>
                <FieldLabel htmlFor="column-gap">column-gap</FieldLabel>
                <Input
                  id="column-gap"
                  value={config.absoluteGaps.col}
                  onChange={(e) => handleAbsoluteGapChange(e, "col")}
                />
              </Field>
              <Field>
                <FieldLabel htmlFor="row-gap">row-gap</FieldLabel>
                <Input
                  id="row-gap"
                  value={config.absoluteGaps.row}
                  onChange={(e) => handleAbsoluteGapChange(e, "row")}
                />
              </Field>
            </CollapsibleContent>
          </FieldGroup>
          <CollapsibleTrigger
            render={(props) => (
              <Button
                {...props}
                variant="outline"
                size="icon"
                className="hover:cursor-pointer"
              >
                {config.displayAbsoluteGaps ? (
                  <IconArrowAutofitWidthFilled />
                ) : (
                  <IconArrowAutofitContentFilled />
                )}
              </Button>
            )}
          />
        </Collapsible>
      </CardContent>
    </Card>
  )
}

export { GapsModule }
