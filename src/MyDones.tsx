import { DocumentId } from "automerge-repo"
import { CalendarWeek } from "./CalendarWeek"

export function MyDones() {
  return (
    <CalendarWeek
      dones={[
        {
          id: "1" as DocumentId,
          content: "First thing - day 1",
          date: "2023-01-23",
          userId: "fred" as DocumentId,
        },
        {
          id: "2" as DocumentId,
          content: "Second thing - day 1",
          date: "2023-01-23",
          userId: "fred" as DocumentId,
        },
        {
          id: "3" as DocumentId,
          content: "First thing - day 2",
          date: "2023-01-24",
          userId: "fred" as DocumentId,
        },
        {
          id: "4" as DocumentId,
          content: "Second thing - day 2",
          date: "2023-01-24",
          userId: "fred" as DocumentId,
        },
        {
          id: "5" as DocumentId,
          content: "First thing - day 3",
          date: "2023-01-25",
          userId: "fred" as DocumentId,
        },
        {
          id: "6" as DocumentId,
          content: "Second thing - day 3",
          date: "2023-01-25",
          userId: "fred" as DocumentId,
        },
      ]}
    />
  )
}
