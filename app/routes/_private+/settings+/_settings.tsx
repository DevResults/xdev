import { SecondaryNav } from "ui/SecondaryNav"

export default function Settings() {
  return (
    <>
      <SecondaryNav heading="Settings" items={[]} />
      <main className="flex h-screen flex-col items-center justify-center gap-2 px-2 pb-[10%] sm:px-12">
        <p className="flex flex-col items-center">
          <span className="mr-1 text-6xl text-gray-400">
            <IconCalendarSmile />
          </span>
          <span className="text-sm">Coming soon!</span>
        </p>
      </main>
    </>
  )
}
