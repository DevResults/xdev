import {
  Navigate,
  Outlet,
  Route,
  RouterProvider,
  createBrowserRouter,
  createRoutesFromElements,
} from "react-router-dom"
import { Dones } from "./Dones"
import { Layout } from "./Layout"
import { TeamAdmin } from "./components/TeamAdmin"
import { ErrorPage } from "./pages/ErrorPage"
import { MyDones } from "./pages/MyDones"
import { TeamDones } from "./pages/TeamDones"
import { getSunday } from "./util/getSunday"

export function Router() {
  const currentWeek = getSunday().toString()

  const AppOutlet = (
    <Layout>
      <Outlet />
    </Layout>
  )

  const DonesOutlet = (
    <Dones>
      <Outlet />
    </Dones>
  )

  return (
    <RouterProvider
      router={createBrowserRouter(
        createRoutesFromElements(
          <Route path="" element={AppOutlet} errorElement={<ErrorPage />}>
            <Route index element={<Navigate to="dones" />} />
            <Route path="dones" element={DonesOutlet}>
              <Route index element={<Navigate to={`me`} />} />
              <Route path="me">
                <Route index element={<Navigate to={currentWeek} />} />
                <Route path=":date" element={<MyDones />} />
              </Route>
              <Route path="team">
                <Route index element={<Navigate to={currentWeek} />} />
                <Route path=":date" element={<TeamDones />} />
              </Route>
            </Route>
            <Route path="team" element={<TeamAdmin />} />
          </Route>,
        ),
      )}
    />
  )
}
