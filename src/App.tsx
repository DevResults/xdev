import { LocalDate } from "@js-joda/core"
import { useLiveQuery } from "dexie-react-hooks"
import { useSelector } from "react-redux"
import {
  BrowserRouter,
  Navigate,
  Outlet,
  Route,
  Routes,
} from "react-router-dom"
import { AppFrame } from "./AppFrame"

import { ErrorPage, MyDones, TeamDones } from "./pages"
import { PrivateRoute } from "./PrivateRoute"

export function App() {
  const today = LocalDate.now().toString()

  const root = (
    <PrivateRoute>
      <AppFrame>
        <Outlet />
      </AppFrame>
    </PrivateRoute>
  )

  return (
    <div className="p-2 h-screen flex">
      <BrowserRouter>
        <Routes>
          <Route path="/" element={root} errorElement={<ErrorPage />}>
            <Route index element={<Navigate to="dones" />} />
            <Route path="dones" element={<Outlet />}>
              <Route index element={<Navigate to={`me`} />} />
              <Route path="me">
                <Route index element={<Navigate to={today} />} />
                <Route path=":date" element={<MyDones />} />
              </Route>
              <Route path="team">
                <Route index element={<Navigate to={today} />} />
                <Route path=":date" element={<TeamDones />} />
              </Route>
            </Route>
          </Route>
        </Routes>
      </BrowserRouter>
    </div>
  )
}

// TODO: extract "Dones" component out of AppFrame
