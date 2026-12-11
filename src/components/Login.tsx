import { useState } from "react"
import { useAtom } from "jotai"
import { Navigate } from "react-router"
import { userAtom } from "@/store/auth"

export function Login() {
  const [user, setUser] = useAtom(userAtom)
  const [name, setName] = useState("")
  if (user) return <Navigate to="/posts" replace />

  return (
    <div className="flex min-h-screen items-center justify-center px-4">
      <form
        onSubmit={(e) => {
          e.preventDefault()
          if (name.trim()) setUser(name.trim())
        }}
        className="w-full max-w-sm rounded-2xl border border-stone-200 bg-white p-8 shadow-sm dark:border-stone-800 dark:bg-stone-900"
      >
        <h1 className="text-3xl font-bold">Inkwell</h1>
        <p className="mt-1 text-sm text-stone-500">Enter your name to start writing.</p>
        <input
          autoFocus
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Your name"
          className="mt-6 w-full rounded-lg border border-stone-300 bg-transparent px-3 py-2 outline-none focus:border-amber-600 dark:border-stone-700"
        />
        <button className="mt-4 w-full rounded-lg bg-amber-600 py-2 font-medium text-white hover:bg-amber-700">
          Continue
        </button>
      </form>
    </div>
  )
}
