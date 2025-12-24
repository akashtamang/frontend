

import React from 'react'

const Home = () => {
return (
<section className="min-h-screen bg-linear-to-br from-gray-900 to-black text-white flex items-center">
    <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-10 items-center">
        
        {/* Left Content */}
        <div>
        <h1 className="text-4xl md:text-6xl font-bold leading-tight">
            Hi, I'm <span className="text-blue-500">Akash Tamang</span>
        </h1>

        <p className="mt-4 text-lg text-gray-300">
            A passionate <span className="text-white font-semibold">MERN Stack Developer</span>  
            building modern web applications with clean UI & strong logic.
        </p>

        <div className="mt-6 flex gap-4">
            <a
            href="#projects"
            className="px-6 py-3 bg-blue-600 hover:bg-blue-700 rounded-lg font-semibold transition"
            >
            View Projects
            </a>

            <a
            href="#contact"
            className="px-6 py-3 border border-gray-400 hover:bg-white hover:text-black rounded-lg font-semibold transition"
            >
            Contact Me
            </a>
        </div>
        </div>

        {/* Right Content (Profile Image / Card) */}
        <div className="flex justify-center">
        <div className="w-64 h-64 bg-gray-800 rounded-full flex items-center justify-center shadow-xl">
            <span className="text-6xl font-bold text-blue-500">AT</span>
        </div>
        </div>

    </div>
    </section>
)
}

export default Home
