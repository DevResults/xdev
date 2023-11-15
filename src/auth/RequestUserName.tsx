import { useRef } from "react"

export const RequestUserName = ({
  onSubmit,
}: {
  onSubmit: (userName: string) => void
}) => {
  const userNameRef = useRef<HTMLInputElement>(null)
  return (
    <form
      onSubmit={(e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault()
        const userName = userNameRef.current?.value
        if (userName !== undefined && userName !== "") {
          onSubmit(userName)
        }
      }}
    >
      <h2>Welcome to XDev!</h2>
      <p>Please enter your first name:</p>
      <input type="text" ref={userNameRef} />
      <button>Go</button>
    </form>
  )
}
