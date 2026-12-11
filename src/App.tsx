import { BrowserRouter, Navigate, Route, Routes } from "react-router"
import { AuthLayout } from "@/components/AuthLayout"
import { PostList } from "@/components/PostList"
import { PostEditor } from "@/components/PostEditor"
import { PostView } from "@/components/PostView"
import { Login } from "@/components/Login"

export function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route element={<AuthLayout />}>
          <Route path="/posts" element={<PostList />} />
          <Route path="/posts/:slug" element={<PostView />} />
          <Route path="/new" element={<PostEditor />} />
          <Route path="/posts/:slug/edit" element={<PostEditor />} />
        </Route>
        <Route path="*" element={<Navigate to="/posts" replace />} />
      </Routes>
    </BrowserRouter>
  )
}
