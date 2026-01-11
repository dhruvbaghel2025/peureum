"use client";
import { useState } from "react";

export default function ReportPage() {
  const [fileName, setFileName] = useState("No file chosen");

  return (
    <main className="min-h-screen bg-white flex flex-col md:flex-row">
      
      {/* LEFT SIDE — FORM */}
      <section className="w-full md:w-1/2 flex flex-col justify-center px-6 py-10 md:px-16 lg:px-24">
        
        <h1 className="text-3xl md:text-4xl font-extrabold text-green-700">
          Report a Cleanliness Issue 🧹
        </h1>

        <p className="text-gray-600 mt-2 mb-8">
          Help keep PEUREUM clean — upload a photo, share the location, and describe the issue.
        </p>

        <form className="flex flex-col gap-6">
          
          {/* UPLOAD */}
          <div className="flex flex-col">
            <label className="font-medium text-gray-700">Upload Photo</label>
            <div className="flex items-center gap-3 mt-1">
              <label className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-md cursor-pointer transition">
                Choose File
                <input
                  type="file"
                  className="hidden"
                  onChange={(e) => setFileName(e.target.files[0]?.name || "No file chosen")}
                />
              </label>
              <span className="text-gray-500 text-sm truncate">
                {fileName}
              </span>
            </div>
          </div>

          {/* LOCATION */}
          <div className="flex flex-col">
            <label className="font-medium text-gray-700">Location</label>
            <input
              type="text"
              placeholder="Enter nearest landmark or place"
              className="border border-green-300 rounded-md px-3 py-2 mt-1 focus:outline-none focus:ring-2 focus:ring-green-500"
            />
          </div>

          {/* DESCRIPTION */}
          <div className="flex flex-col">
            <label className="font-medium text-gray-700">Description</label>
            <textarea
              rows="4"
              placeholder="Briefly describe the issue..."
              className="border border-green-300 rounded-md px-3 py-2 mt-1 focus:outline-none focus:ring-2 focus:ring-green-500 resize-none"
            ></textarea>
          </div>

          {/* SUBMIT */}
          <button 
            type="submit"
            className="w-full bg-green-600 hover:bg-green-700 text-white font-semibold py-3 rounded-lg transition"
          >
            Submit Complaint
          </button>
        </form>
      </section>

      {/* RIGHT SIDE — INFO PANEL */}
      <section className="hidden md:flex w-full md:w-1/2 bg-gradient-to-br from-green-500 to-green-700 text-white items-center justify-center px-10 py-10 relative">
        
        <div className="max-w-md text-center">
          <h2 className="text-3xl font-bold mb-4">Make a Difference 🌍</h2>
          <p className="text-green-50 mb-8">
            Every small report helps us take action faster.
            Thanks for being a responsible citizen of PEUREUM!
          </p>

          <div className="bg-white text-green-700 px-6 py-3 rounded-full font-semibold shadow-lg w-fit mx-auto">
            Together We Keep It Clean
          </div>
        </div>

        {/* Soft circle visuals */}
        <div className="absolute bottom-6 right-8 w-32 h-32 rounded-full bg-white/20 blur-xl"></div>
        <div className="absolute top-6 left-8 w-40 h-40 rounded-full bg-white/20 blur-xl"></div>
        
      </section>
    </main>
  );
}
