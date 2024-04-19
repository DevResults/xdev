import { useTeam } from "hooks/useTeam"
import { SecondaryNav } from "ui/SecondaryNav"
import { DeviceList } from "./ui/DeviceList"

export default function Settings() {
  const { devices } = useTeam()
  return (
    <>
      <SecondaryNav heading="Settings" items={[]} />
      <div className="px-2">
        <DeviceList devices={devices} />
      </div>
    </>
  )
}
