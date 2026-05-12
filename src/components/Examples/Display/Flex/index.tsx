import { Link } from "@tanstack/react-router"

import { DisplayFlexCanva } from "./canva"
import { AlignmentsModule } from "./Modules/Alignments"
import { DirectionModule } from "./Modules/Direction"
import { GapsModule } from "./Modules/Gaps"
import { ItemCountModule } from "./Modules/ItemCount"
import { JustifiesModule } from "./Modules/Justifies"
import { DisplayFlexProvider } from "./provider"
import { DisplayFlexResources } from "./resources"

const FlexExample = () => {
  return (
    <DisplayFlexProvider>
      <div className="grid grid-cols-[500px_800px] items-center gap-x-12">
        <div className="flex max-w-md flex-col gap-y-6">
          <DisplayFlexResources />

          <ItemCountModule />
          <DirectionModule />
          <GapsModule />
          <AlignmentsModule />
          <JustifiesModule />
        </div>

        <DisplayFlexCanva />

        <p>
          Something wrong or missing ? <Link to="/">report it</Link>.
        </p>
      </div>
    </DisplayFlexProvider>
  )
}

export { FlexExample }
