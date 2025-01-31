import { useTeam } from "hooks/useTeam"
import { Outlet } from "react-router-dom"
import { Devices } from "ui/Devices"

export default function DevicesPage() {
  const { device, devices } = useTeam()
  return (
    <>
      <Devices ownDevice={device} devices={devices ?? []} />
      {/* Outlet for dialogs */}
      <Outlet />
    </>
  )
}
