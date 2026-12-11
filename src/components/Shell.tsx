import { useEffect } from "react"
import { useAtom, useSetAtom } from "jotai"
import { Link, Outlet, useNavigate } from "react-router"
import { userAtom } from "@/store/auth"
import { darkAtom } from "@/store/theme"

export function Shell() {
  const [dark, setDark] = useAtom(darkAtom)
  const [user, setUser] = useAtom(userAtom)
  const navigate = useNavigate()

  useEffect(() => {
    document.documentElement.classList.toggle("dark", dark)
  }, [dark])

  return (
    <div className="mx-auto max-w-4xl px-6 py-8">
      <header className="mb-10 flex items-center justify-between">
        <Link to="/posts" className="text-2xl font-bold">
          Inkwell
        </Link>
        <div className="flex items-center gap-3 text-sm">
          <span className="text-stone-500">Hi, {user}</span>
          <button onClick={() => setDark(!dark)} className="rounded-lg border px-3 py-1 dark:border-stone-700">
            {dark ? "Light" : "Dark"}
          </button>
          <button
            onClick={() => {
              setUser(null)
              navigate("/login")
            }}
            className="rounded-lg border px-3 py-1 dark:border-stone-700"
          >
            Log out
          </button>
        </div>
      </header>
      <Outlet />
    </div>
  )
}
