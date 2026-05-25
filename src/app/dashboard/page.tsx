import { createClient } from '@/lib/supabase/server'
import { redirect } from 'next/navigation'

async function signOut() {
  'use server'
  const { createClient } = await import('@/lib/supabase/server')
  const supabase = await createClient()
  await supabase.auth.signOut()
  redirect('/login')
}

export default async function DashboardPage() {
  const supabase = await createClient()

  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) {
    redirect('/login')
  }

  return (
    <div className="min-h-screen bg-[#1f1f24]">
      <nav className="border-b border-white/10 px-6 py-4 flex items-center justify-between">
        <h1 className="text-white font-bold text-xl">Ascend</h1>
        <form action={signOut}>
          <button
            type="submit"
            className="text-sm text-gray-400 hover:text-white transition"
          >
            Sign out
          </button>
        </form>
      </nav>

      <main className="max-w-4xl mx-auto px-6 py-12">
        <h2 className="text-2xl font-bold text-white mb-2">
          Welcome back
        </h2>
        <p className="text-gray-400 mb-8">{user.email}</p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-[#2a2a30] rounded-xl p-6">
            <p className="text-gray-400 text-sm mb-1">My Roadmap</p>
            <p className="text-white font-semibold">Coming soon</p>
          </div>
          <div className="bg-[#2a2a30] rounded-xl p-6">
            <p className="text-gray-400 text-sm mb-1">AI Counselor</p>
            <p className="text-white font-semibold">Coming soon</p>
          </div>
          <div className="bg-[#2a2a30] rounded-xl p-6">
            <p className="text-gray-400 text-sm mb-1">Resources</p>
            <p className="text-white font-semibold">Coming soon</p>
          </div>
        </div>
      </main>
    </div>
  )
}
