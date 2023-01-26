export function getSunday(d: Date) {
  var day = d.getDay(),
    diff = d.getDate() - day
  return new Date(Date.UTC(d.getFullYear(), d.getMonth(), diff))
}
