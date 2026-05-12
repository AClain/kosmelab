import { IconExternalLink } from "@tabler/icons-react"

import {
  Item,
  ItemActions,
  ItemContent,
  ItemDescription,
  ItemTitle,
} from "@/components/ui/item"
import { Kbd } from "@/components/ui/kbd"

const DisplayFlexResources = () => {
  return (
    <div className="flex flex-col gap-y-2">
      <Item
        variant="outline"
        render={
          <a
            href="https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/gap"
            target="_blank"
            rel="noopener noreferrer"
          >
            <ItemContent>
              <ItemTitle>MDN</ItemTitle>
              <ItemDescription>
                Visit the full documentation about <Kbd>gap</Kbd>.
              </ItemDescription>
            </ItemContent>
            <ItemActions>
              <IconExternalLink className="size-4" />
            </ItemActions>
          </a>
        }
      />
      <Item
        variant="outline"
        render={
          <a
            href="https://tailwindcss.com/docs/gap"
            target="_blank"
            rel="noopener noreferrer"
          >
            <ItemContent>
              <ItemTitle>Tailwind</ItemTitle>
              <ItemDescription>
                Learn how to use <Kbd>gap</Kbd> with Tailwind.
              </ItemDescription>
            </ItemContent>
            <ItemActions>
              <IconExternalLink className="size-4" />
            </ItemActions>
          </a>
        }
      />
    </div>
  )
}

export { DisplayFlexResources }
