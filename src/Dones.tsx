import { DonesNav } from "./DonesNav"
import { WeekNav } from "./components/WeekNav"

export const Dones = ({ children }: { children: React.ReactNode }) => {
  return (
    <>
      {/* top navigation */}
      <div className="py-2 flex flex-row gap-2 w-full border-b mb-6 h-12">
        <DonesNav />
      </div>
      {/* week navigation */}
      <div className="px-2">
        <WeekNav />
      </div>
      <div className="px-2 h-full">{children}</div>
    </>
  )
}
