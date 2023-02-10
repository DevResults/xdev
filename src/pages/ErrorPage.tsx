import { useRouteError } from "react-router-dom"

export function ErrorPage() {
  const error = useRouteError() as Response | Error
  console.error(error)

  const message = isResponseError(error) ? error.statusText : error.message

  return (
    <div className="h-screen w-1/3 mx-auto">
      <h1>Oops!</h1>
      <p>Sorry, an unexpected error has occurred.</p>
      <p>
        <i>{message}</i>
      </p>
    </div>
  )
}

// type guard Response vs Error
const isResponseError = (error: Response | Error): error is Response => {
  return "statusText" in error
}
