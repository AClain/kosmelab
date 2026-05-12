import { createRoute } from "@tanstack/react-router"

import { FlexExample } from "@/components/Examples/Display/Flex"

import { rootRoute } from "./router"

const displayRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/display/flex",
  component: () => <FlexExample />,
})

export { displayRoute }
