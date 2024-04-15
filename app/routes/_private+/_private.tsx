import { DbProvider } from "context/db/DbProvider"
import { AuthContextProvider } from "context/auth/AuthContextProvider"
import { Backdrop } from "ui/Backdrop"
import { Sidebar } from "ui/Sidebar"
import { Fade } from "ui/transitions/Fade"
import { Slide } from "ui/transitions/Slide"
import * as Headless from "@headlessui/react"
import { Drawer, DrawerContent, DrawerBody, DrawerFooter } from "@ui/drawer"
export default function Private() {
  return (
    <Layout>
      <Outlet />
    </Layout>
  )
}

function Layout({ children }: { children: React.ReactNode }) {
  const [sidebarOpen, setSidebarOpen] = useState(false)

  return (
    <AuthContextProvider>
      <DbProvider>
        {/* slideout sidebar */}
        <Drawer open={sidebarOpen} direction="left" onOpenChange={open => setSidebarOpen(open)}>
          <div className="lg:hidden">
            {/* sidebar container */}
            <DrawerContent
              className="fixed bottom-0 left-0 flex h-full w-[12em] rounded-none"
              handle={null}
            >
              {/* close sidebar button */}
              <div className="absolute left-full top-0 flex w-12 justify-center pt-2">
                <button className="p-1" onClick={() => setSidebarOpen(false)}>
                  <span className="sr-only">Close sidebar</span>
                  <IconX className="size-5 text-white" aria-hidden="true" />
                </button>
              </div>

              {/* sidebar */}
              <div className="flex h-full grow flex-col gap-y-5 overflow-y-auto bg-white">
                <Sidebar close={() => setSidebarOpen(false)} />
              </div>
            </DrawerContent>
          </div>
        </Drawer>

        {/* fixed sidebar */}
        <div
          className={cx(
            "fixed inset-y-0 z-10 w-[12em] flex-col",
            // only visible on larger screens
            "hidden lg:flex",
          )}
        >
          <Sidebar />
        </div>

        {/* show sidebar button */}
        <div
          className={cx(
            "absolute top-0 z-40 flex h-12 w-12 items-center border-r pl-4",
            // only visible on smaller screens
            "lg:hidden",
          )}
        >
          <button
            className="text-neutral-700"
            title="Open sidebar"
            onClick={() => setSidebarOpen(true)}
          >
            <span className="sr-only">Open sidebar</span>
            <IconMenu2 className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        {/* page */}
        <main className={`flex h-screen w-full flex-col gap-2 pb-2 lg:pl-[12em]`}>{children}</main>
      </DbProvider>
    </AuthContextProvider>
  )
}
