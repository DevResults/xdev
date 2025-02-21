import type { Meta, StoryObj } from "@storybook/react"
import { createDevice } from "context/Auth/createDevice"
import { Devices } from "../Devices"
import { userAgentStrings } from "./util/userAgentStrings"

const macBook =
  "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0.0.0 Safari/537.36"
const iPhone =
  "Mozilla/5.0 (iPhone; CPU iPhone OS 17_4_1 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.4.1 Mobile/15E148 Safari/604.1"
const herb = { userName: "herb" }
const herbLaptop = createDevice(herb, macBook)
const herbPhone = createDevice(herb, iPhone)
const allTheDevices = Object.values(userAgentStrings).map(ua => createDevice(herb, ua))

const meta: Meta<typeof Devices> = {
  title: "Settings/Devices",
  component: Devices,
  parameters: {
    layout: "padded",
    controls: { disable: true },
  },
  args: { ownDevice: herbLaptop },
}

export default meta
type Story = StoryObj<typeof meta>

// STORIES

export const OneDevice: Story = {
  args: { devices: [herbLaptop] },
}

export const TwoDevices: Story = {
  args: { devices: [herbLaptop, herbPhone] },
}

export const AllTheDevices: Story = {
  args: { devices: [herbLaptop, ...allTheDevices] },
}
