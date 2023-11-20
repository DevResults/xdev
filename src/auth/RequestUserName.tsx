import { useRef } from "react"
import { FirstUseWrapper } from "./FirstUseWrapper"
import cx from "classnames"
import { Button } from "../components"

export const RequestUserName = ({
  onSubmit,
}: {
  onSubmit: (userName: string) => void
}) => {
  const userNameRef = useRef<HTMLInputElement>(null)
  const submit = () => {
    const userName = userNameRef.current?.value
    if (userName !== undefined && userName !== "") {
      onSubmit(userName)
    }
  }
  return (
    <form
      className={cx([
        "flex flex-col space-y-4 border rounded-md p-6 m-6",
        "w-full",
        "sm:w-[25em]",
      ])}
      onSubmit={submit}
    >
      <p className="text-center">
        <label htmlFor="userName">Enter your first name to get started:</label>
      </p>
      <div
        className={cx([
          "flex w-full ",
          "flex-col space-y-2",
          "sm:flex-row sm:space-x-2",
        ])}
      >
        <input
          id="userName"
          name="userName"
          ref={userNameRef}
          type="text"
          autoFocus={true}
          // prevent onepassword from autocompleting
          readOnly
          onFocus={e => e.target.removeAttribute("readOnly")}
          onBlur={e => e.target.setAttribute("readOnly", "true")}
          //
          className={cx([
            "border py-1 px-3 flex-grow rounded-md font-bold",
            "text-sm",
            "sm:text-base",
          ])}
          placeholder=""
        />
        <Button
          type="button"
          size="sm"
          color="primary"
          className="justify-center"
          onClick={submit}
        >
          Continue
        </Button>
      </div>
    </form>
  )
}
