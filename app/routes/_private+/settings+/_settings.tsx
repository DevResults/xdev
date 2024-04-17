import { SecondaryNav } from "ui/SecondaryNav"
import { CenteredLayout } from "ui/layouts/CenteredLayout"

export default function Settings() {
  return (
    <>
      <SecondaryNav heading="Settings" items={[]} />
      <CenteredLayout>
        <p className="flex flex-col items-center">
          <span className="text-6xl text-gray-400">
            <IconAdjustments />
          </span>
          <span className="text-sm">Coming soon!</span>
        </p>
      </CenteredLayout>
    </>
  )
}
