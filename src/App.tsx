import {
  BrowserRouter,
  Navigate,
  Outlet,
  Route,
  Routes,
} from "react-router-dom"
import { AppFrame } from "./AppFrame"
import { PrivateRoute } from "./PrivateRoute"
import { ErrorPage } from "./pages/ErrorPage"
import { MyDones } from "./pages/MyDones"
import { TeamDones } from "./pages/TeamDones"
import { getSunday } from "./util/getSunday"

export function App() {
  const currentWeek = getSunday().toString()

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
    </div>
  )
}
