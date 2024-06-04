# Spec: Hours Tracking Features

In service of the DevResults pitch [XDev: Hours, Performance](https://github.com/DevResults/DevResults/issues/5051) this spec will document the expectations for delivering Hours Tracking functionality to offer reasonable feature parity with our company [hours spreadsheet](https://docs.google.com/spreadsheets/d/1omXj7cbPhk0M9GOzrQ2erDYznEC0IObHIhuy7IKbqWk).

## Schema

There are some other, related [experiments](./performance-experiments.md) that we'd like to perform to answer the question of how we structure the storage of the Hours Tracking data but the general schema of the data should remain equivalent with what we're collecting in the Hours Spreadsheet.

### TimeEntry

This object represents a single time tracking entry

| Field          | Type        | Required? | Description                                                                                  |
| -------------- | ----------- | --------- | -------------------------------------------------------------------------------------------- |
| `id`           | `string`    | ✔️        | The unique ID for the `TimeEntry` record                                                     |
| `userId`       | `string`    | ✔️        | A reference to the `Contact` that owns the entry                                             |
| `date`         | `LocalDate` | ✔️        | The date the entry occurred. Stored as a serialized version (e.g. `localDate.toString()`)    |
| `durationMins` | `number`    | ✔️        | An integer representing the duration of the entry in minutes. Default value is `60` (1 hour) |
| `projectId`    | `string`    | ✔️        | A reference to the `Project` related to the entry                                            |
| `clientId`     | `string`    |           | Optional reference to the `Client` related to the entry                                      |
| `description`  | `string`    |           | Optional description of the work done for the entry                                          |

### Project

This object represents a DevResults project

| Field           | Type      | Required? | Description                                                         |
| --------------- | --------- | --------- | ------------------------------------------------------------------- |
| `id`            | `string`  | ✔️        | The unique ID for the `Project` record                              |
| `code`          | `string`  | ✔️        | The display code for the `Project`. Used for imports and references |
| `requireClient` | `boolean` |           | If `true`, a `clientId` will also be required in a `TimeEntry`      |
| `description`   | `string`  |           | Long-form description of the project                                |

### Client

This object represents a DevResults customer

| Field          | Type     | Required? | Description                                                                                                        |
| -------------- | -------- | --------- | ------------------------------------------------------------------------------------------------------------------ |
| `id`           | `string` | ✔️        | The unique ID for the `Client` record                                                                              |
| `code`         | `string` | ✔️        | The display code for the `Client`. Used for imports and references                                                 |
| `description`  | `string` |           | Long-form description of the client                                                                                |
| `organization` | `string` |           | The parent organization for the client. Used to group clients together (e.g. instances for an enterprise customer) |

## Functionality

We're shooting for rough feature parity with the existing [spreadsheet](https://docs.google.com/spreadsheets/d/1omXj7cbPhk0M9GOzrQ2erDYznEC0IObHIhuy7IKbqWk/edit). People should be able to continue to use whatever system they're currently using to track their own time from day to day (e.g. Toggl, direct entry, etc). The new tool will of course work differently but it should not be more cumbersome.

> See [XDev: Hours, Performance pitch](https://github.com/DevResults/DevResults/issues/5051) for the full wish list provided by team.

### Hours entry

- I can view my hours a week at a time as shown in the mockup; hours and dones are shown on the same screen
- When entering hours I can tag clients and projects
- When typing a client or project tag, I get an autocomplete popup showing options to choose from
- If I enter an invalid entry (can't parse or fails validation rules), the text is preserved and flagged, along with information about what's wrong, so I can fix it
- If I paste in a set of entries as multiple lines (e.g. exported from a system like Toggl), they are parsed into individual entries
- I can select an entry by (clicking on it and the UI shows that it is selected)
- I can delete an entry by selecting and then pressing delete
- I can edit an entry by selecting and then clicking in the text
- I can move an entry from one day to another in the same week by dragging and dropping (also ctrl-X/ctrl-V?)
- I can easily duplicate hours entries (click to select then ctrl-C/ctrl-V ? or alt-drag?)

![](./mockup.png)

### Parsing

- Client tags are prefixed with `@` and must match the full client code (e.g. `@INL` or `@globalwaterpartnership`)
- Project tags are prefixed with `#` and can match either the full project code (e.g. `#OUT`, `#feature:project-x`) or just the part after the colon (e.g. `#project x`) (I guess it's fine to have spaces in a tag?)
- Durations can be entered as **decimals** (e.g. `2.25` or `.5`)
- Durations can be entered as **hours:minutes** (e.g. `2:15`, `:30` or `0:30`, `1h`, `1h30`)
- Durations can be entered as **minutes** (e.g. `90m` or `30min`)
- All parsing is case-insensitive (e.g. `30MIN` or `30min`, `@INL` or `@inl`, or `@globalwaterpartnership` or `@GlobalWaterPartnership`)
- An entry with multiple client tags, multiple project tags, or multiple durations is not valid
- An entry with no duration is given a default duration (1 hour?) (or should it be left no duration, as a placeholder?)
- An entry with a duration of over 12 hours is invalid
- An entry tagged with a project that has `requireClient:true` and no client tag is invalid
- Any remaining text in an entry that is not a client tag, a project tag, or a duration is treated as the description

### Administration

- I can manage the list of clients (create/remove/update/delete)
- I can manage the list of projects (create/remove/update/delete)
- I can export or copy either list as csv (or json?)

### Completeness analysis

- We can spot-check dataset completeness with a view that mimics the current spreadsheet's [By Human](https://docs.google.com/spreadsheets/d/1omXj7cbPhk0M9GOzrQ2erDYznEC0IObHIhuy7IKbqWk/edit#gid=1882274375) tab.

### Nice to have/stretch goals

- I can increase or decrease duration by dragging up or down on the bottom edge of the entry
- I get autocomplete for repeated entries (i.e. if I type "**sprint c** ..." I get prompted with "**sprint c**heckin @overhead"
