import { auth, signOut } from "@/auth"

export async function UserMenu() {
  const session = await auth()

  if (!session?.user) return null

  return (
    <div className="absolute top-4 right-4 flex items-center gap-4">
      <span className="text-sm font-bold bg-white px-3 py-1 border-2 border-ink shadow-[2px_2px_0px_#1A1A1A]">
        {session.user.email}
      </span>
      <form
        action={async () => {
          "use server"
          await signOut({ redirectTo: "/login" })
        }}
      >
        <button
          type="submit"
          className="text-sm font-bold text-white bg-error px-3 py-1 border-2 border-ink shadow-[2px_2px_0px_#1A1A1A] hover:translate-y-px hover:shadow-[1px_1px_0px_#1A1A1A] transition-all"
        >
          Logout
        </button>
      </form>
    </div>
  )
}
