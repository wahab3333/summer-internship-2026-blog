import { atomWithStorage } from "jotai/utils"

// Fake auth: just remembers a display name. No backend.
export const userAtom = atomWithStorage<string | null>("inkwell.user", null)
