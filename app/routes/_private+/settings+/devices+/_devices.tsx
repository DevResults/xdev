import { useTeam } from "hooks/useTeam"
import { Devices } from "./ui/Devices"

export default function MyDevices() {
  const { device, devices } = useTeam()
  return <Devices ownDevice={device} devices={devices} />
}
