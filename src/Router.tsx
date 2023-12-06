import {
  BrowserRouter,
  Navigate,
  Outlet,
  Route,
  Routes,
} from "react-router-dom"
import { ErrorPage } from "./pages/ErrorPage"
import { MyDones } from "./pages/MyDones"
import { TeamDones } from "./pages/TeamDones"
import { getSunday } from "./util/getSunday"
import { App } from "./App"

export function Router() {
  const currentWeek = getSunday().toString()

  const root = (
    <App>
      <Outlet />
    </App>
  )

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={root} errorElement={<ErrorPage />}>
          <Route index element={<Navigate to="dones" />} />
          <Route path="dones" element={<Outlet />}>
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
        </Route>
      </Routes>
    </BrowserRouter>
  )
}
