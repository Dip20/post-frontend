"use client";

import { FcGoogle } from "react-icons/fc";
import { FaApple, FaGithub, FaFacebookF } from "react-icons/fa";

export default function SocialLoginButtons() {
    const socialProviders = [
        { name: "Google", icon: <FcGoogle />, bg: "bg-white", text: "text-gray-800" },
        { name: "Apple", icon: <FaApple />, bg: "bg-white", text: "text-gray-800" },
        { name: "GitHub", icon: <FaGithub />, bg: "bg-white", text: "text-gray-800" },
        { name: "Facebook", icon: <FaFacebookF />, bg: "bg-white", text: "text-gray-800" },
    ];

    return (
        <div className="flex justify-center gap-3 mb-6">
            {socialProviders.map((provider) => (
                <button
                    key={provider.name}
                    className={`flex gap-1 px-4 py-3 rounded-lg border border-gray-300 ${provider.bg} ${provider.text} font-medium hover:bg-gray-100 transition`} style={{ cursor: "pointer" }}>
                    {provider.icon}
                </button>
            ))}
        </div>
    );
}
