import type { DeviceWithSecrets } from "@localfirst/auth"

export const DeviceList = ({ devices = [] }: Props) => {
  return (
    <>
      <h2>Devices</h2>
      {devices?.map(d => <div className="grid">{d.deviceName}</div>)}
    </>
  )
}
type Props = {
  devices?: DeviceWithSecrets[]
}
