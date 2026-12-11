import { useAtomValue } from "jotai"
import { Navigate } from "react-router"
import { userAtom } from "@/store/auth"
import { Shell } from "@/components/Shell"

export function AuthLayout() {
  const user = useAtomValue(userAtom)
  return user ? <Shell /> : <Navigate to="/login" replace />
}
