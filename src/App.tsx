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

import { useDones } from "./hooks"
import { ErrorPage, MyDones, TeamDones } from "./pages"
import { PrivateRoute } from "./PrivateRoute"
import { selectWeek } from "./store"

export function App() {
  const { forDateRange } = useDones()
  const { start, end } = useSelector(selectWeek)
  const filteredDones = useLiveQuery(forDateRange(start, end), [start, end], [])

  return (
    <div className="p-2 h-screen flex">
      <BrowserRouter>
        <Routes>
          <Route
            path="/"
            element={
              <PrivateRoute>
                <AppFrame>
                  <Outlet />
                </AppFrame>
              </PrivateRoute>
            }
            errorElement={<ErrorPage />}
          >
            <Route index element={<Navigate to="dones" />} />
            <Route path="dones" element={<Outlet />}>
              <Route index element={<Navigate to="me" />} />
              <Route path="me" element={<MyDones dones={filteredDones} />} />
              <Route
                path="team"
                element={<TeamDones dones={filteredDones} />}
              />
            </Route>
          </Route>
        </Routes>
      </BrowserRouter>
    </div>
  )
}
