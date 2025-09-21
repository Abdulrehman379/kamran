"use client"
import React, { useState } from "react"

const Page: React.FC = () => {
  const [section, setSection] = useState<"home" | "about" | "contact">("home")

  return (
    <div className="flex flex-col min-h-screen bg-gradient-to-b from-purple-50 via-pink-50 to-blue-50">
      {/* Header */}
      <header className="bg-gradient-to-r from-blue-600 to-purple-600 shadow-md fixed top-0 w-full z-10">
        <nav className="flex justify-center gap-8 p-4 text-white font-semibold tracking-wide">
          {["home", "about", "contact"].map((s) => (
            <button
              key={s}
              onClick={() => setSection(s as any)}
              className={`capitalize transition ${
                section === s ? "underline text-yellow-300" : "hover:text-gray-200"
              }`}
            >
              {s}
            </button>
          ))}
        </nav>
      </header>

      {/* Content */}
      <main className="flex-1 pt-24 px-6">
        {section === "home" && (
          <section className="text-center max-w-2xl mx-auto">
            <h1 className="text-5xl font-extrabold text-gray-800 mb-4 leading-tight">
              Welcome to <span className="text-blue-600">Abdul Rehman's</span> Website
            </h1>
            <p className="text-gray-700 mb-6 text-lg leading-relaxed">
              Ye ek colorful aur professional website hai jo Next.js 15 aur Tailwind CSS se banayi gayi hai.
            </p>
            <img
              src="/home.jpg"
              alt="Home"
              className="mx-auto rounded-2xl shadow-2xl w-48 h-48 max-w-md border-4 border-pink-300"
            />
          </section>
        )}

        {section === "about" && (
          <section className="max-w-2xl mx-auto bg-white rounded-2xl shadow-lg p-8 border-l-8 border-purple-500">
            <h2 className="text-4xl font-bold text-purple-600 mb-4">About Abdul Rehman</h2>
            <p className="text-gray-800 text-lg leading-relaxed">
              Mera naam <span className="font-semibold">Abdul Rehman</span> hai. 
              Main ek frontend developer hoon jo modern aur responsive websites design karta hoon. 
              Mera focus hamesha clean design aur best user experience par hota hai.
            </p>
          </section>
        )}

        {section === "contact" && (
          <section className="max-w-2xl mx-auto bg-white rounded-2xl shadow-lg p-8 border-l-8 border-blue-500">
            <h2 className="text-4xl font-bold text-blue-600 mb-4">Contact Abdul Rehman</h2>
            <p className="text-gray-800 mb-4 text-lg">
              Rabta karne ke liye email ya phone ka use karein:
            </p>
            <div className="space-y-3">
              <a
                href="mailto:abdulrehmanbhatti976@gmail.com"
                className="block text-blue-600 font-medium hover:underline"
              >
                📧 abdulrehmanbhatti976@gmail.com
              </a>
              <a
                href="tel:+923458229007"
                className="block text-blue-600 font-medium hover:underline"
              >
                📞 +92 345 8229007
              </a>
            </div>
          </section>
        )}
      </main>

      {/* Footer */}
      <footer className="bg-gradient-to-r from-purple-600 to-blue-600 text-white text-center text-sm p-4">
        © {new Date().getFullYear()} Abdul Rehman. All rights reserved.
      </footer>
    </div>
  )
}

export default Page
