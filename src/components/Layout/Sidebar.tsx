import { IconChevronRight, IconFile, IconFolder } from "@tabler/icons-react"
import {
  Link,
  type LinkComponentProps,
  useLocation,
} from "@tanstack/react-router"

import { cn } from "@/lib/utils"

import { Button } from "../ui/button"
import { Card, CardContent } from "../ui/card"
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "../ui/collapsible"

type FileTreeItem =
  | { name: string; href?: LinkComponentProps["to"] }
  | { name: string; href?: LinkComponentProps["to"]; items: FileTreeItem[] }

const menuTree: FileTreeItem[] = [
  {
    name: "HTML",
    items: [],
  },
  {
    name: "CSS",
    items: [
      {
        name: "display",
        items: [
          { name: "flex.tsx", href: "/display/flex" },
          { name: "grid.tsx" },
        ],
      },
    ],
  },
  {
    name: "Javascript",
    items: [],
  },
  {
    name: "Lab",
    items: [
      {
        name: "colors.tsx",
      },
    ],
  },
  { name: "about.tsx" },
]

const hasMatchingHref = (
  menuItem: FileTreeItem,
  currentPath: string
): boolean => {
  if ("items" in menuItem && menuItem.items) {
    return menuItem.items.some((child) => hasMatchingHref(child, currentPath))
  }
  return menuItem.href === currentPath
}

const renderItem = (menuItem: FileTreeItem, currentPath: string) => {
  if ("items" in menuItem) {
    const shouldBeOpen = hasMatchingHref(menuItem, currentPath)
    return (
      <Collapsible key={menuItem.name} defaultOpen={shouldBeOpen}>
        <CollapsibleTrigger
          render={
            <Button
              variant="ghost"
              size="sm"
              className="group w-full justify-start transition-none hover:cursor-pointer hover:bg-accent hover:text-accent-foreground"
            >
              <IconChevronRight className="transition-transform group-data-panel-open:rotate-90" />
              <IconFolder />
              {menuItem.name}
            </Button>
          }
        />
        <CollapsibleContent className="style-lyra:ml-4 mt-1 ml-5">
          <div className="flex flex-col gap-1 hover:cursor-pointer">
            {menuItem.items.map((child) => renderItem(child, currentPath))}
          </div>
        </CollapsibleContent>
      </Collapsible>
    )
  }

  return (
    <Link to={menuItem.href}>
      <Button
        key={menuItem.name}
        variant="link"
        size="sm"
        className={cn(
          "w-full justify-start gap-2 text-foreground hover:cursor-pointer",
          currentPath === menuItem.href && "bg-muted hover:bg-muted/50"
        )}
      >
        <IconFile />
        <span>{menuItem.name}</span>
      </Button>
    </Link>
  )
}

const Sidebar = () => {
  const location = useLocation()
  const currentPath = location.pathname

  return (
    <Card className="mx-auto h-full w-full gap-2" size="sm">
      <CardContent>
        <div className="flex flex-col gap-1">
          {menuTree.map((item) => renderItem(item, currentPath))}
        </div>
      </CardContent>
    </Card>
  )
}

export { Sidebar }
