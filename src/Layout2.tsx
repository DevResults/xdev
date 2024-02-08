import { Dialog, Transition } from "@headlessui/react"
import {
  Bars3Icon,
  CalendarIcon,
  CheckBadgeIcon,
  LockClosedIcon,
  UserIcon,
  UsersIcon,
  XMarkIcon,
} from "@heroicons/react/24/outline"
import cx from "classnames"
import { Fragment, useState } from "react"
import { useLocation } from "react-router-dom"
import { Avatar } from "./components/Avatar"
import { useTeam } from "./hooks/useTeam"
import { Loading } from "./pages/Loading"

type Icon = typeof XMarkIcon

type Item = {
  name: string
  href: string
  icon: Icon
}

const navigation: Item[] = [
  { name: "Dones", href: "/dones", icon: CheckBadgeIcon },
  { name: "Hours", href: "/hours", icon: CalendarIcon },
]

const userNavigation: Item[] = [
  { name: "Team", href: "/team", icon: UsersIcon },
  { name: "Your profile", href: "/profile", icon: UserIcon },
  { name: "Sign out", href: "/signout", icon: LockClosedIcon },
]

export const Layout = ({ children }: Props) => {
  const { pathname } = useLocation()
  const [sidebarOpen, setSidebarOpen] = useState(false)

  const { self, signOut } = useTeam()

  if (self === undefined) return <Loading />

  const sidebar = (
    <div className="flex flex-col overflow-y-auto bg-gray-50 pb-2 h-full">
      {/* user avatar & name */}
      <p className="flex flex-row items-center px-4 py-2 h-12 border-b">
        <span className="w-10">
          <Avatar size="sm" userId={self.userId} className="mx-auto" />
        </span>
        <span className="truncate text-sm  text-black">{self.fullName}</span>
      </p>

      {/* App navigation */}
      <div className="grow">
        <NavigationLinks pathname={pathname} items={navigation} />
      </div>

      {/* User navigation */}
      <NavigationLinks pathname={pathname} items={userNavigation} />
    </div>
  )

  return (
    <>
      <div>
        <Transition.Root show={sidebarOpen} as={Fragment}>
          <Dialog
            as="div"
            className="relative z-50 lg:hidden"
            onClose={setSidebarOpen}
          >
            <Transition.Child
              as={Fragment}
              enter="transition-opacity ease-linear duration-300"
              enterFrom="opacity-0"
              enterTo="opacity-100"
              leave="transition-opacity ease-linear duration-300"
              leaveFrom="opacity-100"
              leaveTo="opacity-0"
            >
              <div className="fixed inset-0 bg-gray-900/80" />
            </Transition.Child>

            <div className="fixed inset-0 flex">
              <Transition.Child
                as={Fragment}
                enter="transition ease-in-out duration-300 transform"
                enterFrom="-translate-x-full"
                enterTo="translate-x-0"
                leave="transition ease-in-out duration-300 transform"
                leaveFrom="translate-x-0"
                leaveTo="-translate-x-full"
              >
                <Dialog.Panel className="relative mr-16 flex w-full max-w-xs flex-1">
                  <Transition.Child
                    as={Fragment}
                    enter="ease-in-out duration-300"
                    enterFrom="opacity-0"
                    enterTo="opacity-100"
                    leave="ease-in-out duration-300"
                    leaveFrom="opacity-100"
                    leaveTo="opacity-0"
                  >
                    {/* close button */}
                    <div className="absolute left-full top-0 flex w-12 justify-center pt-2">
                      <button
                        type="button"
                        className="p-1"
                        onClick={() => setSidebarOpen(false)}
                      >
                        <span className="sr-only">Close sidebar</span>
                        <XMarkIcon
                          className="h-4 w-4 text-white"
                          aria-hidden="true"
                        />
                      </button>
                    </div>
                  </Transition.Child>
                  <div className="flex grow flex-col gap-y-5 overflow-y-auto bg-white">
                    {sidebar}
                  </div>
                  ``
                </Dialog.Panel>
              </Transition.Child>
            </div>
          </Dialog>
        </Transition.Root>

        <div className="hidden lg:fixed lg:inset-y-0 lg:z-50 lg:flex lg:w-72 lg:flex-col">
          {sidebar}
        </div>

        {/* show sidebar button */}
        <div className="sticky top-0 z-40 flex items-center gap-x-6 bg-white px-2 py-2 shadow-sm sm:px-2 lg:hidden">
          <button
            type="button"
            className=" text-gray-700 lg:hidden p-2"
            onClick={() => setSidebarOpen(true)}
          >
            <span className="sr-only">Open sidebar</span>
            <Bars3Icon className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        {/* page */}
        <main className="lg:pl-72 h-screen pb-2">
          {/* TODO put secondary navigation here, so hamburger menu can be on same row */}
          <div className="flex flex-col w-full h-full">{children}</div>
        </main>
      </div>
    </>
  )
}

type Props = {
  children: React.ReactNode
}

const NavigationLinks = ({
  pathname,
  items,
}: {
  pathname: string
  items: Item[]
}) => {
  const isCurrent = ({ href }: Item) => pathname.startsWith(href)

  return (
    <nav>
      <ul role="list" className="flex-col gap-y-2">
        {items.map(item => (
          <li key={item.name} className="px-4">
            <a
              href={item.href}
              className={cx(
                isCurrent(item) ?
                  "bg-gray-50 text-black font-bold"
                : "text-gray-700 hover:text-primary-600 hover:bg-gray-50",
                "group flex items-center rounded-md py-2 text-sm leading-6 "
              )}
            >
              <span className="w-10">
                <item.icon
                  className={cx(
                    isCurrent(item) ? "text-black" : (
                      "text-gray-400 group-hover:text-primary-600"
                    ),
                    "h-5 w-5 shrink-0 mx-auto"
                  )}
                  aria-hidden="true"
                />
              </span>
              {item.name}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  )
}
