import { Alert, AlertDescription, AlertTitle } from "@ui/alert"
import { useDatabase } from "hooks/useDatabase"
import { useTeam } from "hooks/useTeam"
import { $ } from "lib/Effect"
import { DoneEntry } from "schema/DoneEntry"
import { DoneEntryGenerator } from "./ui/DoneEntryGenerator"
import { DoneEntryImporter } from "./ui/DoneEntryImporter"
import { TimeEntryImporter } from "./ui/TimeEntryImporter"

export default function DangerZone() {
  const { timeEntries, doneEntries, clients, projects, contacts } = useDatabase()

  return (
    <div>
      <div className="flex flex-col gap-4">
        <Alert variant="danger">
          <IconExclamationCircle />
          <AlertTitle>Careful!</AlertTitle>
          <AlertDescription>
            The tools on this page overwrite existing data and shouldn't be used in production.
          </AlertDescription>
        </Alert>
        <div className="flex flex-col gap-2 divide-y border-t">
          {[
            {
              heading: "Generate dones data",
              content: (
                <div className="w-[30em]">
                  <DoneEntryGenerator
                    contacts={Object.values(contacts)}
                    add={done => $(doneEntries.add(new DoneEntry(done)))}
                    destroyAll={() => $(doneEntries.destroyAll())}
                  />
                </div>
              ),
            },
            {
              heading: "Import dones data",
              content: (
                <DoneEntryImporter
                  defaultOpen={true}
                  contacts={Object.values(contacts)}
                  add={done => $(doneEntries.add(new DoneEntry(done)))}
                />
              ),
            },
            { heading: "Generate hours data", content: <div>TODO</div> },
            {
              heading: "Import hours data",
              content: (
                <div>
                  <TimeEntryImporter
                    defaultOpen={true}
                    add={timeEntry => $(timeEntries.add(timeEntry))}
                    contacts={$(contacts.all())}
                    clients={$(clients.all())}
                    projects={$(projects.all())}
                  />
                </div>
              ),
            },
          ].map(({ heading, content }) => (
            <div className="flex flex-row py-2">
              <h3 className="w-[14em] flex-none">{heading}</h3>
              <div className="flex-grow">{content}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
