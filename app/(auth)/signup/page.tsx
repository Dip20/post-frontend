import Link from 'next/link'
import { MessageCircle } from 'lucide-react'
import SocialLoginButtons from '@/components/SocialLoginButtons'

export default function SignupPage() {
    return (
        <div className="min-h-screen bg-gradient-to-br from-purple-50 to-blue-50 flex items-center justify-center p-6">
            <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md p-8">
                <div className="text-center mb-8">
                    <Link href="/" className="flex items-center justify-center gap-2 text-purple-600 mb-4">
                        <MessageCircle className="w-10 h-10" />
                        <span className="text-3xl font-bold">Post</span>
                    </Link>
                    <h2 className="text-2xl font-bold text-gray-800">Create your account</h2>
                    <p className="text-gray-600 mt-2">Start connecting with friends and family</p>
                </div>

                <SocialLoginButtons />

                <div className="relative mb-6">
                    <div className="absolute inset-0 flex items-center">
                        <div className="w-full border-t border-gray-300"></div>
                    </div>
                    <div className="relative flex justify-center text-sm">
                        <span className="px-4 bg-white text-gray-500">Or continue with email</span>
                    </div>
                </div>

                <form className="space-y-4">
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Full Name</label>
                        <input type="text" className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent outline-none" placeholder="John Doe" />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Email</label>
                        <input type="email" className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent outline-none" placeholder="john@example.com" />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Password</label>
                        <input type="password" className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent outline-none" placeholder="••••••••" />
                    </div>
                    <Link href="/chat" className="block w-full bg-purple-600 text-white py-3 rounded-lg font-semibold hover:bg-purple-700 transition text-center">
                        Sign Up
                    </Link>
                </form>

                <p className="text-center mt-6 text-gray-600">
                    Already have an account?
                    <Link href="/login" className="text-purple-600 font-semibold ml-1 hover:underline">
                        Log in
                    </Link>
                </p>
            </div>
        </div>
    )
}