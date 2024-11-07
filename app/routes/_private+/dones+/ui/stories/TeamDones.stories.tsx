import { LocalDate } from "@js-joda/core"
import type { Meta, StoryObj } from "@storybook/react"
import { contacts } from "data/contacts"
import { storyContact } from "ui/stories/util/storyContact"
import { generateDones } from "../../lib/generateDones"
import { TeamDones } from "../TeamDones"
import { randomElement } from "lib/randomElement"
import { makeRandom } from "@herbcaudill/random"
import type { Contact } from "schema/Contact"

const random = makeRandom("dones")

const meta: Meta<typeof TeamDones> = {
  title: "Dones/TeamDones",
  component: TeamDones,
  args: {
    contacts,
    self: storyContact("herb"),
  },
}

export default meta
type Story = StoryObj<typeof meta>

const generateDonesForContacts = (contacts: Contact[]) => {
  return generateDones({
    today: LocalDate.parse("2024-11-08"),
    weeks: 1,
    productivity: 0.75,
    enthusiasm: 0.05,
    contacts,
  })
}

export const Empty: Story = {
  args: {
    dones: generateDonesForContacts([]),
  },
}

export const Partial: Story = {
  args: {
    dones: generateDonesForContacts(random.sample(contacts, 5)),
  },
}

export const Full: Story = {
  args: {
    dones: generateDonesForContacts(contacts),
  },
}
