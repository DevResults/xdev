import type { DeviceWithSecrets, UnixTimestamp } from "@localfirst/auth"
import { getDeviceIcon, getBrowserIcon, getOsIcon } from "lib/getDeviceIcon"
import { MetadataList } from "./MetadataList"
import { Button } from "@ui/button"

export const Devices = ({ self, devices = [], onRemove = () => {} }: Props) => {
  return (
    <>
      <h2>Devices</h2>
      <div
        className="Devices my-3 grid w-full max-w-xl gap-x-4 border-t text-sm"
        style={{
          gridTemplateColumns: "1fr min-content",
        }}
      >
        {devices?.map(({ deviceName, deviceId, deviceInfo, created }) => (
          <div className="col-span-2 grid grid-cols-subgrid items-center border-b p-2">
            <div className="flex flex-1 flex-row items-center gap-2">
              <div className="text-3xl">{getDeviceIcon(deviceInfo)}</div>
              <div className="flex-1">
                <div className="font-medium">{deviceName}</div>
                <MetadataList>
                  <div>{toDate(created)}</div>
                  <div className="flex gap-1">
                    {getOsIcon(deviceInfo)}
                    {deviceInfo.device.vendor} {deviceInfo.device.model ?? deviceInfo.os.name}
                  </div>
                  <div className="flex gap-1">
                    {getBrowserIcon(deviceInfo)}
                    {deviceInfo.browser.name} {deviceInfo.browser.version.split(".")[0]}
                  </div>
                </MetadataList>
              </div>
              <div>
                {self.deviceId !== deviceId ?
                  <Button intent="danger" onClick={() => onRemove(deviceId)}>
                    Remove
                  </Button>
                : null}
              </div>
            </div>
          </div>
        ))}
      </div>
    </>
  )
}

type Props = {
  self: DeviceWithSecrets
  devices?: Array<Device | DeviceWithSecrets>
  onRemove: (deviceId: string) => void
}

const toDate = (timestamp?: UnixTimestamp) =>
  timestamp ?
    new Date(timestamp).toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
    })
  : null
