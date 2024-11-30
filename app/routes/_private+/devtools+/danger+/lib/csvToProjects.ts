import { parse } from "csv-parse/sync"
import { Project } from "schema/Project"

type ProjectCsvRow = {
  fullCode: string
  requiresClient: string
  description: string
}

const csvRows = (csvData: string) => {
  const options = {
    columns: ["fullCode", "requiresClient", "description"],
    skip_empty_lines: true,
    relax_column_count: true,
    rtrim: true,
    ltrim: true,
  }
  return parse(csvData, options) as ProjectCsvRow[]
}

export function csvToProjects(csvData: string) {
  return csvRows(csvData).map(row => {
    const [code, subCode] = row.fullCode.split(/:\s+/).map(s => s.trim().replaceAll(" ", "-"))
    return new Project({
      code,
      subCode,
      requiresClient: row.requiresClient?.toString() === "true",
      description: row.description,
    })
  })
}
