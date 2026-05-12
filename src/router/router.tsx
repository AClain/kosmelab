import { IconExternalLink, IconMenu2 } from "@tabler/icons-react"
import { createRootRoute, createRouter, Outlet } from "@tanstack/react-router"

import { Sidebar } from "@/components/Layout/Sidebar"
import { Button } from "@/components/ui/button"
import {
  Item,
  ItemActions,
  ItemContent,
  ItemDescription,
  ItemTitle,
} from "@/components/ui/item"
import {
  Sheet,
  SheetContent,
  SheetFooter,
  SheetTrigger,
} from "@/components/ui/sheet"

import { displayRoute } from "./display"

import { indexRoute } from "."

const rootRoute = createRootRoute({
  component: () => (
    <main className="grid min-h-screen w-full place-items-center">
      <Sheet>
        <SheetTrigger
          render={
            <Button
              variant="outline"
              className="absolute top-8 left-8 hover:cursor-pointer"
            >
              <IconMenu2 /> Menu
            </Button>
          }
        />
        <SheetContent side="left">
          <div className="h-full p-4 pt-12">
            <Sidebar />
          </div>

          <SheetFooter>
            <Item
              variant="outline"
              render={
                <a
                  href="https://developer.mozilla.org/docs"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <ItemContent>
                    <ItemTitle>MDN</ItemTitle>
                    <ItemDescription>
                      Visit the MDN documentation.
                    </ItemDescription>
                  </ItemContent>
                  <ItemActions>
                    <IconExternalLink className="size-4" />
                  </ItemActions>
                </a>
              }
            />
            {/* TODO add repo link */}
            <Item
              variant="outline"
              render={
                <a
                  href="https://github.com/facebook/react"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <ItemContent>
                    <ItemTitle>Github</ItemTitle>
                    <ItemDescription>Explore the codebase.</ItemDescription>
                  </ItemContent>
                  <ItemActions>
                    <IconExternalLink className="size-4" />
                  </ItemActions>
                </a>
              }
            />
          </SheetFooter>
        </SheetContent>
      </Sheet>
      <Outlet />
    </main>
  ),
})

const routeTree = rootRoute.addChildren([indexRoute, displayRoute])

const router = createRouter({ routeTree })

declare module "@tanstack/react-router" {
  interface Register {
    router: typeof router
  }
}

export { rootRoute, router }
