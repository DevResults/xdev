import type { DeviceWithSecrets } from "@localfirst/auth"
import { getDeviceIcon } from "lib/getDeviceIcon"

export const Devices = ({ devices = [] }: Props) => {
  console.log({ devices })
  return (
    <>
      <h2>Devices</h2>
      <div
        className="Devices my-3 grid w-full max-w-xl gap-x-4 border-t text-sm"
        style={{
          gridTemplateColumns: "min-content 1fr min-content",
        }}
      >
        {devices?.map(({ deviceName }) => (
          <div className="col-span-3 grid grid-cols-subgrid items-center border-b p-2">
            <div>{getDeviceIcon(deviceName)}</div>
            <div>{deviceName}</div>
          </div>
        ))}
      </div>
    </>
  )
}

type Props = {
  devices?: Array<Device | DeviceWithSecrets>
}
