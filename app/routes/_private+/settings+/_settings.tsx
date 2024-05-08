import { useTeam } from "hooks/useTeam"
import { SecondaryNav } from "ui/SecondaryNav"
import { Devices } from "./ui/Devices"

export default function Settings() {
  const { devices } = useTeam()
  return (
    <>
      <SecondaryNav heading="Settings" items={[]} />
      <div className="px-2">
        <Devices devices={devices} />
      </div>
    </>
  )
}
