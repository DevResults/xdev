import { useTeam } from "hooks/useTeam"
import { Outlet } from "react-router-dom"
import { SecondaryNav } from "ui/SecondaryNav"
import { Devices } from "./ui/Devices"

export default function Settings() {
  const { device, devices } = useTeam()
  return (
    <>
      <SecondaryNav heading="Settings" items={[]} />
      <div className="px-2">
        <Devices ownDevice={device} devices={devices} />
        <Outlet />
      </div>
    </>
  )
}
