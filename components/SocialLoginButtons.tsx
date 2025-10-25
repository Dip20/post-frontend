'use client'

export default function SocialLoginButtons() {
    return (
        <div className="flex flex-col gap-4">
            <button className="flex items-center justify-center gap-2 w-full bg-white text-gray-800 rounded-lg p-4">
                <span className="text-lg">Google</span>
            </button>
            <button className="flex items-center justify-center gap-2 w-full bg-white text-gray-800 rounded-lg p-4">
                <span className="text-lg">Apple</span>
            </button>
        </div>
    )
}