import { useContext } from "react"

import { DisplayFlexContext } from "./provider"

const useDisplayFlexContext = () => {
  const context = useContext(DisplayFlexContext)

  if (!context) {
    throw new Error("DisplayFlexContext must be used within its Provider.")
  }

  return context
}

export { useDisplayFlexContext }
