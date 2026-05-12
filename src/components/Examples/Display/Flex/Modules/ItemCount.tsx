import { IconMinus, IconPlus, IconRefresh } from "@tabler/icons-react"

import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Field } from "@/components/ui/field"

import { useDisplayFlexContext } from "../useContext"

const ItemCountModule = () => {
  const { config, setConfig } = useDisplayFlexContext()

  const handleMoreItemClick = () => {
    if (config.itemCount >= 8) {
      return
    }
    setConfig((prev) => ({ ...prev, itemCount: prev.itemCount + 1 }))
  }

  const handleLessItemClick = () => {
    if (config.itemCount <= 1) {
      return
    }
    setConfig((prev) => ({ ...prev, itemCount: prev.itemCount - 1 }))
  }

  const refresh = () => {
    setConfig((prev) => ({ ...prev, itemCount: 4 }))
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
        <CardTitle>Number of items</CardTitle>
        <CardDescription>
          Adds or removes elements from the container.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Field orientation="horizontal">
          <Button
            variant="outline"
            size="icon"
            onClick={handleLessItemClick}
            className="hover:cursor-pointer"
          >
            <IconMinus />
          </Button>
          <span>{config.itemCount}</span>
          <Button
            variant="outline"
            size="icon"
            onClick={handleMoreItemClick}
            className="hover:cursor-pointer"
          >
            <IconPlus />
          </Button>
        </Field>
      </CardContent>
    </Card>
  )
}

export { ItemCountModule }
