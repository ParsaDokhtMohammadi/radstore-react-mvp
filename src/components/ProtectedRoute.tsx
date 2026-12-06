import { Navigate, Outlet, useLocation } from 'react-router-dom'
import { useShop, userOf } from '../services/store'
export default function ProtectedRoute() {
  const u = useShop((s) => userOf(s.db)),
    l = useLocation()
  return u ? (
    <Outlet />
  ) : (
    <Navigate
      replace
      to={'/login?next=' + encodeURIComponent(l.pathname + l.search)}
    />
  )
}
