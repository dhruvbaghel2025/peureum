"use client";
import Link from "next/link";
import { useState } from "react";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="bg-white shadow-md w-full border-b border-green-200">
      <div className="flex justify-between items-center px-6 py-4">
        
        {/* LOGO AREA */}
        <div className="flex items-center gap-2">
          <div className="w-10 h-10 bg-green-300 rounded-full"></div>
          <h1 className="text-2xl font-bold text-green-700">PEUREUM</h1>
        </div>

        {/* DESKTOP MENU */}
<ul className="hidden md:flex gap-6 font-medium text-gray-700 relative">

  {/* HOME + DROPDOWN */}
  <li className="relative group cursor-pointer">

    {/* Home text is a real link again */}
    <Link href="/" className="hover:text-green-600">Home</Link>

    {/* DROPDOWN */}
    <ul className="absolute left-0 top-full mt-2 bg-white shadow-md border border-green-200 rounded-md invisible group-hover:visible opacity-0 group-hover:opacity-100 transition-opacity duration-200 w-36 py-2 z-50">
      <li className="px-4 py-2 hover:bg-green-50">
        <Link href="/admin">Admin</Link>
      </li>
      <li className="px-4 py-2 hover:bg-green-50">
        <Link href="/staff">Staff</Link>
      </li>
    </ul>
  </li>

  {/* Keep your original links unchanged */}
  <li><Link href="/report" className="hover:text-green-600">Report</Link></li>
   <li className="hover:text-green-600">
        <Link href="/track">Track</Link>
      </li>
  <li><Link href="/login" className="hover:text-green-600">Login</Link></li>
</ul>



        {/* MOBILE MENU BUTTON */}
        <button 
          className="md:hidden text-green-700 text-3xl font-bold"
          onClick={() => setOpen(!open)}
        >
          {open ? "✕" : "☰"}
        </button>
      </div>

      {/* MOBILE MENU */}
      {open && (
        <ul className="flex flex-col md:hidden gap-3 py-3 px-6 font-medium text-gray-700 bg-white border-t border-green-200">
          <li><Link href="/" onClick={() => setOpen(false)} className="hover:text-green-600">Home</Link></li>
          <li><Link href="/report" onClick={() => setOpen(false)} className="hover:text-green-600">Report</Link></li>
          <li><Link href="/track" onClick={() => setOpen(false)} className="hover:text-green-600">Track</Link></li>
          <li><Link href="/login" onClick={() => setOpen(false)} className="hover:text-green-600">Login</Link></li>
        </ul>
      )}
    </nav>
  );
}

