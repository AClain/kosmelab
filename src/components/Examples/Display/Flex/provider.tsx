import { createContext, useState, type PropsWithChildren } from "react"

interface Gaps {
  row: number
  col: number
}

interface DisplayFlexConfig {
  direction: string
  gap: number
  absoluteGaps: Gaps
  itemCount: number
  displayAbsoluteGaps: boolean
  alignContent: string
  alignItems: string
  justifyContent: string
  justifyItems: string
}

interface DisplayFlexContextProps {
  config: DisplayFlexConfig
  setConfig: React.Dispatch<React.SetStateAction<DisplayFlexConfig>>
}

const DisplayFlexContext = createContext<DisplayFlexContextProps | null>(null)

const defaultConfig: DisplayFlexConfig = {
  direction: "row",
  gap: 10,
  absoluteGaps: {
    row: 5,
    col: 5,
  },
  itemCount: 4,
  displayAbsoluteGaps: false,
  alignContent: "normal",
  alignItems: "normal",
  justifyContent: "normal",
  justifyItems: "normal",
}

const DisplayFlexProvider = ({ children }: PropsWithChildren) => {
  const [config, setConfig] = useState(defaultConfig)

  return (
    <DisplayFlexContext.Provider
      value={{
        config,
        setConfig,
      }}
    >
      {children}
    </DisplayFlexContext.Provider>
  )
}

export { DisplayFlexContext, DisplayFlexProvider }
