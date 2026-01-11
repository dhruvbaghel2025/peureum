"use client";

import Link from "next/link";
import { useState } from "react";

export default function RegisterPage() {
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");

  const validateEmail = () => {
    const collegePattern = /@.*\.(ac\.in|edu)$/;
    if (!collegePattern.test(email)) {
      setError("Use college email only (.ac.in or .edu)");
    } else {
      setError("");
      alert("Valid! Account created (simulation)."); // backend later
    }
  };

  return (
    <main className="min-h-screen bg-gradient-to-b from-green-50 to-white flex items-center justify-center px-4 py-12">
      <section className="w-full max-w-md bg-white/95 shadow-lg rounded-2xl border border-green-200 p-6 md:p-8">
        
        <h1 className="text-2xl md:text-3xl font-extrabold text-green-700 text-center">
          Create Account 🌿
        </h1>

        <p className="text-gray-600 text-center mt-1 mb-6">
          Join the PEUREUM community
        </p>

        <form 
          className="flex flex-col gap-5"
          onSubmit={(e) => { e.preventDefault(); validateEmail(); }}
        >
          {/* NAME */}
          <div className="flex flex-col">
            <label className="font-medium text-gray-700">Full Name</label>
            <input
              type="text"
              placeholder="Your full name"
              className="border border-green-300 bg-green-50 rounded-md px-3 py-2 mt-1 focus:ring-2 focus:ring-green-500 outline-none"
            />
          </div>

          {/* EMAIL */}
          <div className="flex flex-col">
            <label className="font-medium text-gray-700">College Email</label>
            <input
              type="email"
              placeholder="yourname@college.ac.in"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className={`border ${
                error ? "border-red-400" : "border-green-300"
              } bg-green-50 rounded-md px-3 py-2 mt-1 focus:ring-2 focus:ring-green-500 outline-none`}
            />
            {error && (
              <p className="text-red-500 text-sm mt-1">{error}</p>
            )}
          </div>

          {/* PASSWORD */}
          <div className="flex flex-col">
            <label className="font-medium text-gray-700">Password</label>
            <input
              type="password"
              placeholder="Create password"
              className="border border-green-300 bg-green-50 rounded-md px-3 py-2 mt-1 focus:ring-2 focus:ring-green-500 outline-none"
            />
          </div>

          {/* SUBMIT */}
          <button 
            type="submit"
            className="w-full bg-green-600 hover:bg-green-700 text-white font-semibold py-3 rounded-lg transition"
          >
            Create Account
          </button>
        </form>

        {/* FOOTER LINK */}
        <p className="text-center text-gray-500 text-sm mt-6">
          Already registered?{" "}
          <Link href="/login" className="text-green-700 font-medium hover:underline">
            Login here
          </Link>
        </p>

      </section>
    </main>
  );
}
