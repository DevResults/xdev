import { parse } from "csv-parse/sync"
import { Client } from "schema/Client"

type ClientCsvRow = {
  code: string
  description: string
}

const csvRows = (csvData: string) => {
  const options = {
    columns: ["code", "description"],
    skip_empty_lines: true,
    relax_column_count: true,
    rtrim: true,
    ltrim: true,
  }

  return parse(csvData, options) as ClientCsvRow[]
}

export const csvToClients = (csvData: string) => csvRows(csvData).map(row => new Client(row))
