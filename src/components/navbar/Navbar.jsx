import React from 'react'

function Navbar() {
  return (
    <header className="bg-white shadow-md p-4 flex justify-between items-center">
      <div className="text-2xl font-bold text-blue-600">اسپارک</div>
      <nav className="flex items-center gap-4">
        <a href="/login" className="text-gray-700 hover:text-blue-600">ورود</a>
        <a href="/signup" className="bg-blue-500 text-white px-4 py-2 rounded">ثبت نام</a>
      </nav>
    </header>
  )
}

export default Navbar
