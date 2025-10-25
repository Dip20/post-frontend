import Link from "next/link"
import { MessageCircle, Users, Lock } from "lucide-react"

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-600 via-blue-600 to-cyan-500">
      <nav className="px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-2 text-white">
          <MessageCircle className="w-8 h-8" />
          <span className="text-2xl font-bold">Post</span>
        </div>
        <div className="flex gap-4">
          <Link href="/login" className="px-6 py-2 text-white hover:bg-white/10 rounded-lg transition">
            Login
          </Link>
          <Link href="/signup" className="px-6 py-2 bg-white text-purple-600 rounded-lg font-semibold hover:bg-gray-100 transition">
            Sign Up
          </Link>
        </div>
      </nav>

      <div className="container mx-auto px-6 py-20 text-center text-white">
        <h1 className="text-6xl font-bold mb-6">
          Connect with Anyone, Anywhere
        </h1>
        <p className="text-xl mb-12 text-white/90 max-w-2xl mx-auto">
          Post makes communication seamless with powerful group chats, crystal-clear calls, and intuitive design. Stay connected with what matters most.
        </p>
        <Link href="/signup" className="inline-block px-8 py-4 bg-white text-purple-600 rounded-lg font-bold text-lg hover:scale-105 transform transition shadow-2xl">
          Get Started Free
        </Link>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-20 max-w-5xl mx-auto">
          <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-8 hover:bg-white/20 transition">
            <MessageCircle className="w-12 h-12 mb-4 mx-auto" />
            <h3 className="text-xl font-bold mb-2">Instant Messaging</h3>
            <p className="text-white/80">Send messages, photos, and files instantly</p>
          </div>
          <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-8 hover:bg-white/20 transition">
            <Users className="w-12 h-12 mb-4 mx-auto" />
            <h3 className="text-xl font-bold mb-2">Group Chats</h3>
            <p className="text-white/80">Create groups and collaborate with teams</p>
          </div>
          <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-8 hover:bg-white/20 transition">
            <Lock className="w-12 h-12 mb-4 mx-auto" />
            <h3 className="text-xl font-bold mb-2">Secure & Private</h3>
            <p className="text-white/80">End-to-end encryption for your messages</p>
          </div>
        </div>
      </div>
    </div>
  )
}