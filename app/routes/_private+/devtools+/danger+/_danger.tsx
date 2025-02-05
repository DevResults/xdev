import { Alert, AlertDescription } from "@ui/alert"
import { useDatabase } from "hooks/useDatabase"
import { E } from "lib/Effect"
import { DoneEntry } from "schema/DoneEntry"
import { DoneEntryGenerator } from "./ui/DoneEntryGenerator"
import { DoneEntryImporter } from "./ui/DoneEntryImporter"
import { TimeEntryGenerator } from "./ui/TimeEntryGenerator"
import { TimeEntryImporter } from "./ui/TimeEntryImporter"

export default function DangerPage() {
  const { timeEntries, doneEntries, clients, projects, contacts } = useDatabase()

  return (
    <div>
      <div className="flex flex-col gap-4">
        <Alert variant="danger">
          <IconExclamationCircle />
          <AlertDescription>
            <b>Careful!</b> The tools on this page overwrite existing data and shouldn't be used in
            production.
          </AlertDescription>
        </Alert>
        <div className="flex flex-col gap-2 divide-y border-t">
          {[
            {
              heading: "Generate dones data",
              content: (
                <div className="w-[30em]">
                  <DoneEntryGenerator
                    contacts={E.runSync(contacts.effect.all())}
                    add={done => E.runSync(doneEntries.effect.add(done))}
                    destroyAll={() => E.runSync(doneEntries.effect.destroyAll())}
                  />
                </div>
              ),
            },
            {
              heading: "Import dones data",
              content: (
                <DoneEntryImporter
                  contacts={E.runSync(contacts.effect.all())}
                  add={done => E.runSync(doneEntries.effect.add(new DoneEntry(done)))}
                  destroyAll={() => E.runSync(doneEntries.effect.destroyAll())}
                />
              ),
            },
            {
              heading: "Generate hours data",
              content: (
                <div className="w-[30em]">
                  <TimeEntryGenerator
                    contacts={E.runSync(contacts.effect.all())}
                    clients={E.runSync(clients.effect.all())}
                    projects={E.runSync(projects.effect.all())}
                    add={t => E.runSync(timeEntries.effect.add(t))}
                    destroyAll={() => E.runSync(timeEntries.effect.destroyAll())}
                  />
                </div>
              ),
            },
            {
              heading: "Import hours data",
              content: (
                <div>
                  <TimeEntryImporter
                    defaultOpen={true}
                    destroyAll={() => E.runSync(timeEntries.effect.destroyAll())}
                    add={timeEntry => E.runSync(timeEntries.effect.add(timeEntry))}
                    contacts={E.runSync(contacts.effect.all())}
                    clients={E.runSync(clients.effect.all())}
                    projects={E.runSync(projects.effect.all())}
                  />
                </div>
              ),
            },
          ].map(({ heading, content }) => (
            <div className="flex flex-row py-2" key={heading}>
              <h3 className="w-[14em] flex-none">{heading}</h3>
              <div className="flex-grow">{content}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
