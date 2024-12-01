import { Schema as S } from "@effect/schema"
import { parse } from "csv-parse/sync"
import { Effect as E, pipe } from "effect"
import { BaseError } from "schema/BaseError"

export const parseCsv = <K extends string, T extends Record<K, string>>(
  csvData: string,
  columns: K[],
) => {
  const rows = csvData.trim().split("\n")
  const parsedRows = rows
    .filter(row => row.length > 0)
    .map((input, index) => {
      const parsedRow = parse(input, {
        columns: columns as string[],
        relax_column_count: true,
        trim: true,
      })[0] as T
      return { input, index, ...parsedRow }
    })
  return parsedRows
}

export const csvToSchema = <Encoded extends Record<string, string>, Decoded>(
  csvData: string,
  OutputSchema: S.Schema<Decoded, Encoded> & { fields: S.Struct.Fields },
) =>
  E.gen(function* (_) {
    const fields = Object.keys(OutputSchema.fields as Record<string, unknown>)
    const rows = parseCsv(csvData, fields)

    return yield* E.partition(rows, row => {
      const { input, index, ...rest } = row
      return pipe(
        rest as Encoded,
        S.decode(OutputSchema),
        E.mapBoth({
          onFailure(error) {
            return new CsvParseError({ input, index }, error)
          },
          onSuccess(value: Decoded) {
            return { index, input, ...value }
          },
        }),
      )
    })
  })

type CsvErrorContext = { input: string; index: number }
export class CsvParseError extends BaseError<CsvErrorContext>("CsvParseError") {
  constructor(
    context: CsvErrorContext,
    public readonly cause: Error,
  ) {
    super(`Couldn't parse CSV: \n${cause.message}`, context, cause)
  }
}
