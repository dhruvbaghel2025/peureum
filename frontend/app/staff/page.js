"use client";

import { useState } from "react";

export default function StaffPanel() {
  const [reports, setReports] = useState([
    {
      id: 1,
      title: "Trash near CSE Block",
      description: "Plastic bottles scattered near corridor.",
      location: "CSE Block Entrance",
      date: "Jan 12, 2026",
      status: "Assigned",
    },
    {
      id: 2,
      title: "Overflowing canteen bin",
      description: "Food waste spilling out.",
      location: "Main Canteen",
      date: "Jan 10, 2026",
      status: "In Progress",
    },
  ]);

  const updateStatus = (id, newStatus) => {
    setReports((prev) =>
      prev.map((report) =>
        report.id === id ? { ...report, status: newStatus } : report
      )
    );
  };

  const statusOptions = ["Assigned", "In Progress", "Completed"];

  return (
    <main className="min-h-screen bg-gradient-to-b from-green-50 to-white px-6 py-12 flex items-start justify-center">
      <section className="w-full max-w-5xl bg-white/95 shadow-lg rounded-2xl border border-green-200 p-6 md:p-10">

        <h1 className="text-2xl md:text-3xl font-extrabold text-green-700 text-center">
          Staff Task Panel 🧹
        </h1>
        <p className="text-gray-600 text-center mt-1 mb-8">
          View your assigned cleanup tasks and update progress.
        </p>

        {/* Task Cards */}
        <div className="flex flex-col gap-6">
          {reports.map((task) => (
            <div key={task.id} className="border border-green-200 rounded-xl p-5 shadow-sm bg-green-50">
              
              {/* Title Row */}
              <div className="flex justify-between items-center mb-2">
                <h3 className="text-lg font-semibold text-green-800">
                  {task.title}
                </h3>

                <span
                  className={`px-3 py-1 text-sm font-medium rounded-full border ${
                    task.status === "Completed"
                      ? "bg-green-100 text-green-700 border-green-300"
                      : task.status === "In Progress"
                      ? "bg-yellow-100 text-yellow-700 border-yellow-300"
                      : "bg-blue-100 text-blue-700 border-blue-300"
                  }`}
                >
                  {task.status}
                </span>
              </div>

              {/* Description */}
              <p className="text-gray-700 text-sm mt-1">{task.description}</p>
              <p className="text-gray-500 text-xs mt-1">{task.location}</p>
              <p className="text-gray-400 text-xs mt-1">Reported: {task.date}</p>

              {/* Status Dropdown */}
              <div className="mt-4">
                <label className="text-sm font-medium text-gray-700 mr-2">
                  Update Status:
                </label>
                <select
                  value={task.status}
                  onChange={(e) => updateStatus(task.id, e.target.value)}
                  className="border border-green-300 bg-white rounded-md px-2 py-1 text-sm focus:ring-2 focus:ring-green-500 outline-none"
                >
                  {statusOptions.map((status) => (
                    <option key={status} value={status}>
                      {status}
                    </option>
                  ))}
                </select>
              </div>

            </div>
          ))}
        </div>

      </section>
    </main>
  );
}
