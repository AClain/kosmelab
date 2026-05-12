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

const DirectionModule = () => {
  const { config, setConfig } = useDisplayFlexContext()

  const directions = [
    { label: "row", value: "row" },
    { label: "column", value: "column" },
    { label: "row-reverse", value: "row-reverse" },
    { label: "column-reverse", value: "column-reverse" },
  ]

  const handleDirectionSelect = (direction: string | null) => {
    if (direction) {
      setConfig((prev) => ({ ...prev, direction }))
    }
  }

  const refresh = () => {
    setConfig((prev) => ({
      ...prev,
      direction: "row",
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
        <CardTitle>Direction</CardTitle>
        <CardDescription>
          Sets the <Kbd>flex-direction</Kbd> property.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Select
          items={directions}
          onValueChange={handleDirectionSelect}
          name="direction"
          id="direction"
          value={config.direction}
          defaultValue="row"
        >
          <SelectTrigger className="w-45">
            <SelectValue placeholder="Direction" />
          </SelectTrigger>
          <SelectContent>
            <SelectGroup>
              {directions.map((item) => (
                <SelectItem key={item.value} value={item.value}>
                  {item.label}
                </SelectItem>
              ))}
            </SelectGroup>
          </SelectContent>
        </Select>
      </CardContent>
    </Card>
  )
}

export { DirectionModule }
