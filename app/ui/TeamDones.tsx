import { Card, CardContent, CardHeader, CardTitle } from "@ui/card"
import type { Contact, ContactId } from "schema/Contact"
import { type DoneEntry, type DoneEntryId } from "schema/DoneEntry"
import { Avatar } from "ui/Avatar"
import { DoneDisplay } from "ui/DoneDisplay"

export const TeamDones = ({ dones, contacts, updateLikes, self }: Props) => {
  const donesByUser = dones.reduce<Record<string, DoneEntry[]>>((userDones, doneData) => {
    if (userDones[doneData.contactId]) userDones[doneData.contactId].push(doneData)
    else userDones[doneData.contactId] = [doneData]
    return userDones
  }, {})

  return (
    <div className="flex grow flex-col gap-2 sm:grid sm:grid-cols-3 lg:grid-cols-5">
      {contacts.map(contact => (
        <Card key={contact.id}>
          <CardHeader>
            {/* user's avatar & photo */}
            <CardTitle className="flex flex-row items-center ">
              <Avatar size="sm" className="mr-2" contact={contact} />
              <span>{contact.firstName}</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            {/* user's dones */}
            <ul className="flex flex-col divide-y font-normal text-neutral-700 ">
              {donesByUser[contact.id]?.map(done => (
                <DoneDisplay
                  key={done.id}
                  done={done}
                  className="py-1"
                  updateLikes={likes => updateLikes(done.id, likes)}
                  self={self}
                />
              ))}
            </ul>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}

type Props = {
  dones: DoneEntry[]
  contacts: Contact[]
  updateLikes: (id: DoneEntryId, likes: ContactId[]) => void
  self: Contact
}
