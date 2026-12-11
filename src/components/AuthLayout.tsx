import { useAtomValue } from "jotai"
import { Navigate, Outlet } from "react-router"
import { userAtom } from "@/store/auth"

export function AuthLayout() {
  const user = useAtomValue(userAtom)
  return user ? <Outlet /> : <Navigate to="/login" replace />
}
