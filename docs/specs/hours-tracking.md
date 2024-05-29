# Spec: Hours Tracking Features

In service of the DevResults pitch [XDev: Hours, Performance](https://github.com/DevResults/DevResults/issues/5051) this spec will document the expectations for delivering Hours Tracking functionality to offer reasonable feature parity with our company [Hours Spreadsheet](https://docs.google.com/spreadsheets/d/1omXj7cbPhk0M9GOzrQ2erDYznEC0IObHIhuy7IKbqWk).

## Schema

There are some other, related experiments ([Performance Experiments](./performance-experiments.md)) that we'd like to perform to answer the question of how we structure the storage of the Hours Tracking data but the general schema of the data should remain equivalent with what we're collecting in the Hours Spreadsheet.

### TimeEntry

This object represents a single time tracking entry

| Field          | Type        | Required? | Description                                                                                  |
| -------------- | ----------- | --------- | -------------------------------------------------------------------------------------------- |
| `id`           | `string`    | ✔️        | The unique ID for the `TimeEntry` record                                                     |
| `userId`       | `string`    | ✔️        | A reference to the `Contact` that owns the entry                                             |
| `date`         | `LocalDate` | ✔️        | The date the entry occurred. Stored as a serialized version (e.g. `localDate.toString()`)    |
| `durationMins` | `number`    | ✔️        | An integer representing the duration of the entry in minutes. Default value is `60` (1 hour) |
| `projectId`    | `string`    | ✔️        | A reference to the `Project` related to the entry                                            |
| `clientId`     | `string`    | ❌        | Optional reference to the `Client` related to the entry                                      |
| `description`  | `string`    | ❌        | Optional description of the work done for the entry                                          |

### Project

This object represents a DevResults project

| Field           | Type      | Required? | Description                                                         |
| --------------- | --------- | --------- | ------------------------------------------------------------------- |
| `id`            | `string`  | ✔️        | The unique ID for the `Project` record                              |
| `code`          | `string`  | ✔️        | The display code for the `Project`. Used for imports and references |
| `requireClient` | `boolean` | ❌        | If `true`, a `clientId` will also be required in a `TimeEntry`      |
| `description`   | `string`  | ❌        | Long-form description of the project                                |

### Client

This object represents a DevResults customer

| Field          | Type     | Required? | Description                                                                                                        |
| -------------- | -------- | --------- | ------------------------------------------------------------------------------------------------------------------ |
| `id`           | `string` | ✔️        | The unique ID for the `Client` record                                                                              |
| `code`         | `string` | ✔️        | The display code for the `Client`. Used for imports and references                                                 |
| `description`  | `string` | ❌        | Long-form description of the client                                                                                |
| `organization` | `string` | ❌        | The parent organization for the client. Used to group clients together (e.g. instances for an enterprise customer) |

## Required Functionality

Based on the responses in the [XDev: Hours, Performance pitch](https://github.com/DevResults/DevResults/issues/5051) these are the compiled feature requests.

- **Autocomplete/selectize for Projects and Clients**  
   Also for Notes if possible
- **Robust text field to type an entry using intuitive markup for different fields**  
   For example in Toggl Track typing `troubleshoot indicator reports @ongoing #inl`, where `@ongoing` would look up `Support: Ongoing` project and a `TAB` would select it, and `#inl` selects the INL client tag, and `ENTER` records the entry and goes to the next line. Note that this deviates from the mockups slightly, i.e. the # is used differently
- **Copy button for duplicating repeated tasks**  
   (e.g. a lengthy help ticket, a multi-day training) over several days
- **Bulk import of structured data**  
   We should have an easy way to import data for one or more days in a format similar to that of the Hours Spreadsheet. A minimal implementation would be a textarea that accepts data in CSV format.
- **Easily see a whole week on one page**  
   It would be really annoying to have to navigate to different pages to see different days
- **Easy to see total hours for each day and week**
- **As easy to edit yesterday as today**
- **Time entry durations can be represented to one decimal place**  
  (e.g. `1.3` is roughly 75mins) Precision to the tenth of an hour matches parity to the Hours Spreadsheet and seems reasonable
- **Project and Client code lists are exportable or copyable**  
   This will help keep it easy to maintain everyone's personal tracking systems (e.g. Toggl, Excel, whatever)
- **Default entry is 1 hr, unless user adjusts**
- **Allow adding incomplete entries for the current day or next day**  
   Sometimes it's handy to lay out my work and then slot in the times

These features seem like very useful improvements but go beyond "feature parity" with the Hours Spreadsheet:

- **Drag bars for extending time forward or backward**
- **Whole entry moves as-is through time if clicked-and-dragged NOT on a drag bar**
- **Autocomplete for repeated entries**  
   (i.e. if I type "**sprint chec**..." I get prompted with "**sprint chec**_kin @ overhead_"
- **Offer a way to summarize/aggregate the entries for a week**
  > I use Excel and paste things into Google Sheets ~weekly. The things that make Excel friendly for my workflow are:
  >
  > - Doing a little sort/dedup analysis is how I assemble a more thoughtful story about my week for the weekly meeting. If that's not part of the tool, I'd hope I could at least copy/paste out of the app to Excel so I could do so.

## User Interface

TODO
