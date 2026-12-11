import { BrowserRouter, Navigate, Route, Routes } from "react-router"
import { AuthLayout } from "@/components/AuthLayout"
import { Login } from "@/components/Login"

export function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route element={<AuthLayout />}>
          <Route path="/posts" element={<div className="p-8">Posts coming next</div>} />
        </Route>
        <Route path="*" element={<Navigate to="/posts" replace />} />
      </Routes>
    </BrowserRouter>
  )
}
