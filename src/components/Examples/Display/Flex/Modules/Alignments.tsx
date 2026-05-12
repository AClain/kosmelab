import { IconRefresh } from "@tabler/icons-react"

import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Kbd } from "@/components/ui/kbd"
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"

import { useDisplayFlexContext } from "../useContext"

const alignContentOptions = [
  { label: "normal", value: "normal" },
  { label: "flex-start", value: "flex-start" },
  { label: "flex-end", value: "flex-end" },
  { label: "center", value: "center" },
  { label: "space-between", value: "space-between" },
  { label: "space-around", value: "space-around" },
  { label: "space-evenly", value: "space-evenly" },
  { label: "stretch", value: "stretch" },
]

const alignItemsOptions = [
  { label: "normal", value: "normal" },
  { label: "flex-start", value: "flex-start" },
  { label: "flex-end", value: "flex-end" },
  { label: "center", value: "center" },
  { label: "stretch", value: "stretch" },
  { label: "baseline", value: "baseline" },
]

const AlignmentsModule = () => {
  const { config, setConfig } = useDisplayFlexContext()

  const handleAlignContentSelect = (value: string | null) => {
    if (value) {
      setConfig((prev) => ({ ...prev, alignContent: value }))
    }
  }

  const handleAlignItemsSelect = (value: string | null) => {
    if (value) {
      setConfig((prev) => ({ ...prev, alignItems: value }))
    }
  }

  const refresh = () => {
    setConfig((prev) => ({
      ...prev,
      alignContent: "normal",
      alignItems: "normal",
    }))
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
        <CardTitle>Alignments</CardTitle>
        <CardDescription>
          Sets the <Kbd>align-content</Kbd> and <Kbd>align-items</Kbd>{" "}
          properties.
        </CardDescription>
      </CardHeader>
      <CardContent className="flex flex-col gap-4">
        <div className="flex flex-col gap-2">
          <label htmlFor="align-content" className="text-sm font-medium">
            align-content
          </label>
          <Select
            items={alignContentOptions}
            onValueChange={handleAlignContentSelect}
            name="align-content"
            id="align-content"
            value={config.alignContent}
            defaultValue="normal"
          >
            <SelectTrigger className="w-full">
              <SelectValue placeholder="align-content" />
            </SelectTrigger>
            <SelectContent>
              <SelectGroup>
                {alignContentOptions.map((item) => (
                  <SelectItem key={item.value} value={item.value}>
                    {item.label}
                  </SelectItem>
                ))}
              </SelectGroup>
            </SelectContent>
          </Select>
        </div>

        <div className="flex flex-col gap-2">
          <label htmlFor="align-items" className="text-sm font-medium">
            align-items
          </label>
          <Select
            items={alignItemsOptions}
            onValueChange={handleAlignItemsSelect}
            name="align-items"
            id="align-items"
            value={config.alignItems}
            defaultValue="normal"
          >
            <SelectTrigger className="w-full">
              <SelectValue placeholder="align-items" />
            </SelectTrigger>
            <SelectContent>
              <SelectGroup>
                {alignItemsOptions.map((item) => (
                  <SelectItem key={item.value} value={item.value}>
                    {item.label}
                  </SelectItem>
                ))}
              </SelectGroup>
            </SelectContent>
          </Select>
        </div>
      </CardContent>
    </Card>
  )
}

export { AlignmentsModule }
