'use client'

import { useState } from 'react'
import Link from 'next/link'
import { MessageCircle, Users, Archive, Search, Send, Menu, User, Phone, Video, MoreVertical, Paperclip, Image as ImageIcon, Smile } from 'lucide-react'

export default function ChatInterface() {
    const [selectedChat, setSelectedChat] = useState<number | null>(null)
    const [sidebarOpen, setSidebarOpen] = useState(true)
    const [message, setMessage] = useState('')

    const chats = [
        { id: 1, name: 'Sarah Johnson', lastMessage: 'Hey! How are you doing?', time: '2m ago', unread: 2, avatar: '👩', online: true },
        { id: 2, name: 'Design Team', lastMessage: 'New mockups are ready', time: '15m ago', unread: 5, avatar: '🎨', isGroup: true },
        { id: 3, name: 'Mike Chen', lastMessage: 'Thanks for the help!', time: '1h ago', unread: 0, avatar: '👨', online: true },
        { id: 4, name: 'Product Team', lastMessage: 'Meeting at 3 PM', time: '2h ago', unread: 1, avatar: '💼', isGroup: true },
        { id: 5, name: 'Emma Wilson', lastMessage: 'See you tomorrow!', time: '3h ago', unread: 0, avatar: '👱‍♀️', online: false },
    ]

    const messages = selectedChat ? [
        { id: 1, sender: 'other', text: 'Hey! How are you doing?', time: '10:30 AM' },
        { id: 2, sender: 'me', text: 'Im doing great! How about you?', time: '10:32 AM' },
        { id: 3, sender: 'other', text: 'Pretty good! Working on the new project', time: '10:33 AM' },
        { id: 4, sender: 'me', text: 'Awesome! Let me know if you need any help', time: '10:35 AM' },
    ] : []

    const selectedChatData = chats.find(c => c.id === selectedChat)

    return (
        <div className="h-screen flex bg-gray-50">
            {/* Sidebar */}
            <div className={`${sidebarOpen ? 'w-80' : 'w-0'} bg-white border-r border-gray-200 flex flex-col transition-all duration-300 overflow-hidden`}>
                <div className="p-4 border-b border-gray-200">
                    <div className="flex items-center justify-between mb-4">
                        <div className="flex items-center gap-2 text-purple-600">
                            <MessageCircle className="w-8 h-8" />
                            <span className="text-xl font-bold">Post</span>
                        </div>
                        <Link href="/profile" className="p-2 hover:bg-gray-100 rounded-lg">
                            <User className="w-5 h-5 text-gray-600" />
                        </Link>
                    </div>
                    <div className="relative">
                        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                        <input type="text" placeholder="Search chats..." className="w-full pl-10 pr-4 py-2 bg-gray-100 rounded-lg outline-none focus:ring-2 focus:ring-purple-500" />
                    </div>
                </div>

                <div className="px-4 py-3 border-b border-gray-200">
                    <div className="flex gap-2">
                        <button className="flex-1 flex items-center justify-center gap-2 px-3 py-2 bg-purple-100 text-purple-600 rounded-lg font-medium text-sm">
                            <MessageCircle className="w-4 h-4" />
                            All Chats
                        </button>
                        <button className="flex-1 flex items-center justify-center gap-2 px-3 py-2 hover:bg-gray-100 rounded-lg font-medium text-sm text-gray-600">
                            <Users className="w-4 h-4" />
                            Groups
                        </button>
                        <button className="flex-1 flex items-center justify-center gap-2 px-3 py-2 hover:bg-gray-100 rounded-lg font-medium text-sm text-gray-600">
                            <Archive className="w-4 h-4" />
                            Archive
                        </button>
                    </div>
                </div>

                <div className="flex-1 overflow-y-auto">
                    {chats.map(chat => (
                        <div key={chat.id} onClick={() => setSelectedChat(chat.id)} className={`p-4 border-b border-gray-100 cursor-pointer hover:bg-gray-50 transition ${selectedChat === chat.id ? 'bg-purple-50' : ''}`}>
                            <div className="flex items-center gap-3">
                                <div className="relative">
                                    <div className="w-12 h-12 bg-gradient-to-br from-purple-400 to-blue-400 rounded-full flex items-center justify-center text-2xl">
                                        {chat.avatar}
                                    </div>
                                    {chat.online && <div className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 border-2 border-white rounded-full"></div>}
                                </div>
                                <div className="flex-1 min-w-0">
                                    <div className="flex items-center justify-between mb-1">
                                        <h3 className="font-semibold text-gray-800 truncate">{chat.name}</h3>
                                        <span className="text-xs text-gray-500">{chat.time}</span>
                                    </div>
                                    <div className="flex items-center justify-between">
                                        <p className="text-sm text-gray-600 truncate">{chat.lastMessage}</p>
                                        {chat.unread > 0 && (
                                            <span className="ml-2 px-2 py-0.5 bg-purple-600 text-white text-xs rounded-full">{chat.unread}</span>
                                        )}
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* Main Chat Area */}
            <div className="flex-1 flex flex-col">
                {selectedChatData ? (
                    <>
                        <div className="bg-white border-b border-gray-200 px-6 py-4 flex items-center justify-between">
                            <div className="flex items-center gap-3">
                                <button onClick={() => setSidebarOpen(!sidebarOpen)} className="lg:hidden p-2 hover:bg-gray-100 rounded-lg">
                                    <Menu className="w-5 h-5" />
                                </button>
                                <div className="w-10 h-10 bg-gradient-to-br from-purple-400 to-blue-400 rounded-full flex items-center justify-center text-xl">
                                    {selectedChatData.avatar}
                                </div>
                                <div>
                                    <h2 className="font-semibold text-gray-800">{selectedChatData.name}</h2>
                                    <p className="text-sm text-gray-500">{selectedChatData.online ? 'Online' : 'Offline'}</p>
                                </div>
                            </div>
                            <div className="flex items-center gap-2">
                                <button className="p-2 hover:bg-gray-100 rounded-lg">
                                    <Phone className="w-5 h-5 text-gray-600" />
                                </button>
                                <button className="p-2 hover:bg-gray-100 rounded-lg">
                                    <Video className="w-5 h-5 text-gray-600" />
                                </button>
                                <button className="p-2 hover:bg-gray-100 rounded-lg">
                                    <MoreVertical className="w-5 h-5 text-gray-600" />
                                </button>
                            </div>
                        </div>

                        <div className="flex-1 overflow-y-auto p-6 space-y-4 bg-gray-50">
                            {messages.map(msg => (
                                <div key={msg.id} className={`flex ${msg.sender === 'me' ? 'justify-end' : 'justify-start'}`}>
                                    <div className={`max-w-md ${msg.sender === 'me' ? 'bg-purple-600 text-white' : 'bg-white text-gray-800'} rounded-2xl px-4 py-3 shadow-sm`}>
                                        <p>{msg.text}</p>
                                        <p className={`text-xs mt-1 ${msg.sender === 'me' ? 'text-purple-200' : 'text-gray-500'}`}>{msg.time}</p>
                                    </div>
                                </div>
                            ))}
                        </div>

                        <div className="bg-white border-t border-gray-200 px-6 py-4">
                            <div className="flex items-center gap-3">
                                <button className="p-2 hover:bg-gray-100 rounded-lg">
                                    <Paperclip className="w-5 h-5 text-gray-600" />
                                </button>
                                <button className="p-2 hover:bg-gray-100 rounded-lg">
                                    <ImageIcon className="w-5 h-5 text-gray-600" />
                                </button>
                                <input value={message} onChange={(e) => setMessage(e.target.value)} type="text" placeholder="Type a message..." className="flex-1 px-4 py-2 bg-gray-100 rounded-full outline-none focus:ring-2 focus:ring-purple-500" />
                                <button className="p-2 hover:bg-gray-100 rounded-lg">
                                    <Smile className="w-5 h-5 text-gray-600" />
                                </button>
                                <button className="p-3 bg-purple-600 text-white rounded-full hover:bg-purple-700 transition">
                                    <Send className="w-5 h-5" />
                                </button>
                            </div>
                        </div>
                    </>
                ) : (
                    <div className="flex-1 flex flex-col items-center justify-center text-center p-6">
                        <button onClick={() => setSidebarOpen(!sidebarOpen)} className="lg:hidden absolute top-4 left-4 p-2 hover:bg-gray-100 rounded-lg">
                            <Menu className="w-6 h-6" />
                        </button>
                        <div className="w-32 h-32 bg-gradient-to-br from-purple-100 to-blue-100 rounded-full flex items-center justify-center mb-6">
                            <MessageCircle className="w-16 h-16 text-purple-600" />
                        </div>
                        <h2 className="text-3xl font-bold text-gray-800 mb-3">Welcome to Post</h2>
                        <p className="text-gray-600 max-w-md mb-8">Select a conversation from the sidebar to start chatting, or create a new group to connect with your team.</p>
                        <button className="px-6 py-3 bg-purple-600 text-white rounded-lg font-semibold hover:bg-purple-700 transition flex items-center gap-2">
                            <Users className="w-5 h-5" />
                            Create New Group
                        </button>
                    </div>
                )}
            </div>
        </div>
    )
}