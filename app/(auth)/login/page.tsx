'use client';
import Link from 'next/link'
import { MessageCircle } from 'lucide-react'
import SocialLoginButtons from '@/components/SocialLoginButtons'
import toast from 'react-hot-toast';
import axios from 'axios';
import { useState } from 'react';

export default function LoginPage() {

  const [isSubmitting, setIsSubmitting] = useState(false);
  // process login form
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    axios.post(process.env.NEXT_PUBLIC_API_URL + "/auth/login", {
      email: formData.email,
      password: formData.password,
    })
      .then((res) => {
        if (res.status === 200 || res.status === 201) {
          toast.success("Login Success");
          setFormData({
            email: "",
            password: "",
          });
        } else {
          toast.error(res?.data?.message);
        }
      })
      .catch((err) => {
        console.log(err.response?.data?.message);
        toast.error(err.response?.data?.message);
      })
    setIsSubmitting(false);
  };
  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 to-blue-50 flex items-center justify-center p-6">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md p-8">
        <div className="text-center mb-8">
          <Link href="/" className="flex items-center justify-center gap-2 text-purple-600 mb-4">
            <MessageCircle className="w-10 h-10" />
            <span className="text-3xl font-bold">Post</span>
          </Link>
          <h2 className="text-2xl font-bold text-gray-800">Welcome back</h2>
          <p className="text-gray-600 mt-2">Log in to continue your conversations</p>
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
            <label className="block text-sm font-medium text-gray-700 mb-2">Email</label>
            <input type="email" className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent outline-none" placeholder="john@example.com" />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Password</label>
            <input type="password" className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent outline-none" placeholder="••••••••" />
          </div>
          <div className="flex items-center justify-between">
            <label className="flex items-center">
              <input type="checkbox" className="w-4 h-4 text-purple-600 rounded" />
              <span className="ml-2 text-sm text-gray-600">Remember me</span>
            </label>
            <button type="button" className="text-sm text-purple-600 hover:underline">Forgot password?</button>
          </div>
          <Link href="/chat" className="block w-full bg-purple-600 text-white py-3 rounded-lg font-semibold hover:bg-purple-700 transition text-center">
            Log In
          </Link>
        </form>

        <p className="text-center mt-6 text-gray-600">
          Don't have an account? 
          <Link href="/signup" className="text-purple-600 font-semibold ml-1 hover:underline">
            Sign up
          </Link>
        </p>
      </div>
    </div>
  )
}
