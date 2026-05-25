import Link from 'next/link'

export default function Home() {
  return (
    <div className="min-h-screen bg-[#1f1f24] flex items-center justify-center px-4">
      <div className="text-center">
        <h1 className="text-5xl font-bold text-white mb-4">Ascend</h1>
        <p className="text-gray-400 text-lg mb-10 max-w-sm mx-auto">
          Your AI-powered high school counselor. Get into the college of your dreams.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            href="/signup"
            className="bg-[#3380f2] hover:bg-[#1a60d0] text-white font-semibold rounded-lg px-8 py-3 transition"
          >
            Get Started
          </Link>
          <Link
            href="/login"
            className="border border-white/20 hover:border-white/40 text-white font-semibold rounded-lg px-8 py-3 transition"
          >
            Sign In
          </Link>
        </div>
      </div>
    </div>
  )
}
