'use client'

import Link from 'next/link'
import { ArrowLeft, Bell, Lock, Globe, Archive, LogOut, Image as ImageIcon } from 'lucide-react'

export default function ProfileSettings() {
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-4xl mx-auto p-6">
        <div className="flex items-center gap-4 mb-6">
          <Link href="/chat" className="p-2 hover:bg-white rounded-lg">
            <ArrowLeft className="w-6 h-6" />
          </Link>
          <h1 className="text-2xl font-bold text-gray-800">Profile & Settings</h1>
        </div>

        <div className="bg-white rounded-2xl shadow-sm p-6 mb-6">
          <h2 className="text-lg font-semibold text-gray-800 mb-4">Profile Information</h2>
          <div className="flex items-center gap-6 mb-6">
            <div className="relative">
              <div className="w-24 h-24 bg-gradient-to-br from-purple-400 to-blue-400 rounded-full flex items-center justify-center text-4xl">
                👤
              </div>
              <button className="absolute bottom-0 right-0 p-2 bg-purple-600 text-white rounded-full hover:bg-purple-700 transition">
                <ImageIcon className="w-4 h-4" />
              </button>
            </div>
            <div className="flex-1">
              <h3 className="text-xl font-semibold text-gray-800">John Doe</h3>
              <p className="text-gray-600">john@example.com</p>
              <p className="text-sm text-gray-500 mt-1">Member since October 2024</p>
            </div>
          </div>
          
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Display Name</label>
              <input type="text" defaultValue="John Doe" className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent outline-none" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Bio</label>
              <textarea rows={3} placeholder="Tell us about yourself..." className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent outline-none resize-none"></textarea>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Phone Number</label>
              <input type="tel" placeholder="+1 (555) 000-0000" className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent outline-none" />
            </div>
            <button className="px-6 py-3 bg-purple-600 text-white rounded-lg font-semibold hover:bg-purple-700 transition">
              Save Changes
            </button>
          </div>
        </div>

        <div className="bg-white rounded-2xl shadow-sm p-6 mb-6">
          <h2 className="text-lg font-semibold text-gray-800 mb-4 flex items-center gap-2">
            <Bell className="w-5 h-5" />
            Notifications
          </h2>
          <div className="space-y-4">
            <label className="flex items-center justify-between cursor-pointer">
              <div>
                <p className="font-medium text-gray-800">Push Notifications</p>
                <p className="text-sm text-gray-600">Receive push notifications for new messages</p>
              </div>
              <input type="checkbox" defaultChecked className="w-5 h-5 text-purple-600 rounded" />
            </label>
            <label className="flex items-center justify-between cursor-pointer">
              <div>
                <p className="font-medium text-gray-800">Email Notifications</p>
                <p className="text-sm text-gray-600">Get email updates for missed messages</p>
              </div>
              <input type="checkbox" className="w-5 h-5 text-purple-600 rounded" />
            </label>
            <label className="flex items-center justify-between cursor-pointer">
              <div>
                <p className="font-medium text-gray-800">Message Preview</p>
                <p className="text-sm text-gray-600">Show message content in notifications</p>
              </div>
              <input type="checkbox" defaultChecked className="w-5 h-5 text-purple-600 rounded" />
            </label>
          </div>
        </div>

        <div className="bg-white rounded-2xl shadow-sm p-6 mb-6">
          <h2 className="text-lg font-semibold text-gray-800 mb-4 flex items-center gap-2">
            <Lock className="w-5 h-5" />
            Privacy & Security
          </h2>
          <div className="space-y-4">
            <label className="flex items-center justify-between cursor-pointer">
              <div>
                <p className="font-medium text-gray-800">Read Receipts</p>
                <p className="text-sm text-gray-600">Let others know when you've read their messages</p>
              </div>
              <input type="checkbox" defaultChecked className="w-5 h-5 text-purple-600 rounded" />
            </label>
            <label className="flex items-center justify-between cursor-pointer">
              <div>
                <p className="font-medium text-gray-800">Last Seen</p>
                <p className="text-sm text-gray-600">Show when you were last active</p>
              </div>
              <input type="checkbox" defaultChecked className="w-5 h-5 text-purple-600 rounded" />
            </label>
            <label className="flex items-center justify-between cursor-pointer">
              <div>
                <p className="font-medium text-gray-800">Profile Photo Visibility</p>
                <p className="text-sm text-gray-600">Who can see your profile photo</p>
              </div>
              <select className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 outline-none">
                <option>Everyone</option>
                <option>Contacts Only</option>
                <option>Nobody</option>
              </select>
            </label>
            <button className="w-full px-4 py-3 border-2 border-purple-600 text-purple-600 rounded-lg font-semibold hover:bg-purple-50 transition">
              Change Password
            </button>
            <button className="w-full px-4 py-3 border-2 border-gray-300 text-gray-700 rounded-lg font-semibold hover:bg-gray-50 transition">
              Two-Factor Authentication
            </button>
          </div>
        </div>

        <div className="bg-white rounded-2xl shadow-sm p-6 mb-6">
          <h2 className="text-lg font-semibold text-gray-800 mb-4 flex items-center gap-2">
            <Globe className="w-5 h-5" />
            Appearance
          </h2>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-3">Theme</label>
              <div className="grid grid-cols-3 gap-3">
                <button className="p-4 border-2 border-purple-600 rounded-lg bg-purple-50 font-medium text-purple-600">
                  Light
                </button>
                <button className="p-4 border-2 border-gray-300 rounded-lg hover:border-gray-400 font-medium text-gray-700">
                  Dark
                </button>
                <button className="p-4 border-2 border-gray-300 rounded-lg hover:border-gray-400 font-medium text-gray-700">
                  Auto
                </button>
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-3">Chat Background</label>
              <div className="grid grid-cols-4 gap-3">
                {['bg-gray-100', 'bg-blue-50', 'bg-purple-50', 'bg-green-50'].map((bg, i) => (
                  <button key={i} className={`h-16 ${bg} border-2 ${i === 0 ? 'border-purple-600' : 'border-gray-300'} rounded-lg hover:border-purple-400`}></button>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-2xl shadow-sm p-6">
          <h2 className="text-lg font-semibold text-gray-800 mb-4">Account Actions</h2>
          <div className="space-y-3">
            <button className="w-full px-4 py-3 border-2 border-gray-300 text-gray-700 rounded-lg font-semibold hover:bg-gray-50 transition flex items-center justify-center gap-2">
              <Archive className="w-5 h-5" />
              Download My Data
            </button>
            <Link href="/" className="block w-full px-4 py-3 bg-gray-100 text-gray-700 rounded-lg font-semibold hover:bg-gray-200 transition text-center">
              <span className="flex items-center justify-center gap-2">
                <LogOut className="w-5 h-5" />
                Log Out
              </span>
            </Link>
            <button className="w-full px-4 py-3 border-2 border-red-600 text-red-600 rounded-lg font-semibold hover:bg-red-50 transition">
              Delete Account
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
