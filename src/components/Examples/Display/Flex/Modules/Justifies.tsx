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

const justifyContentOptions = [
  { label: "normal", value: "normal" },
  { label: "flex-start", value: "flex-start" },
  { label: "flex-end", value: "flex-end" },
  { label: "center", value: "center" },
  { label: "space-between", value: "space-between" },
  { label: "space-around", value: "space-around" },
  { label: "space-evenly", value: "space-evenly" },
  { label: "stretch", value: "stretch" },
]

const justifyItemsOptions = [
  { label: "normal", value: "normal" },
  { label: "flex-start", value: "flex-start" },
  { label: "flex-end", value: "flex-end" },
  { label: "center", value: "center" },
  { label: "stretch", value: "stretch" },
]

const JustifiesModule = () => {
  const { config, setConfig } = useDisplayFlexContext()

  const handleJustifyContentSelect = (value: string | null) => {
    if (value) {
      setConfig((prev) => ({ ...prev, justifyContent: value }))
    }
  }

  const handleJustifyItemsSelect = (value: string | null) => {
    if (value) {
      setConfig((prev) => ({ ...prev, justifyItems: value }))
    }
  }

  const refresh = () => {
    setConfig((prev) => ({
      ...prev,
      justifyContent: "normal",
      justifyItems: "normal",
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
        <CardTitle>Justifies</CardTitle>
        <CardDescription>
          Sets the <Kbd>justify-content</Kbd> and <Kbd>justify-items</Kbd>{" "}
          properties.
        </CardDescription>
      </CardHeader>
      <CardContent className="flex flex-col gap-4">
        <div className="flex flex-col gap-2">
          <label htmlFor="justify-content" className="text-sm font-medium">
            justify-content
          </label>
          <Select
            items={justifyContentOptions}
            onValueChange={handleJustifyContentSelect}
            name="justify-content"
            id="justify-content"
            value={config.justifyContent}
            defaultValue="normal"
          >
            <SelectTrigger className="w-full">
              <SelectValue placeholder="justify-content" />
            </SelectTrigger>
            <SelectContent>
              <SelectGroup>
                {justifyContentOptions.map((item) => (
                  <SelectItem key={item.value} value={item.value}>
                    {item.label}
                  </SelectItem>
                ))}
              </SelectGroup>
            </SelectContent>
          </Select>
        </div>

        <div className="flex flex-col gap-2">
          <label htmlFor="justify-items" className="text-sm font-medium">
            justify-items
          </label>
          <Select
            items={justifyItemsOptions}
            onValueChange={handleJustifyItemsSelect}
            name="justify-items"
            id="justify-items"
            value={config.justifyItems}
            defaultValue="normal"
          >
            <SelectTrigger className="w-full">
              <SelectValue placeholder="justify-items" />
            </SelectTrigger>
            <SelectContent>
              <SelectGroup>
                {justifyItemsOptions.map((item) => (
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

export { JustifiesModule }
