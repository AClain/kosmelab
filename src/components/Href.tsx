import type { ComponentProps } from "react"

const Href = ({ children, ...rest }: ComponentProps<"a">) => {
  return (
    <a {...rest} target="_blank" rel="noopener noreferrer">
      {children}
    </a>
  )
}

export { Href }
