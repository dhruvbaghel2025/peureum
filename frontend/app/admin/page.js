"use client";

import { useState } from "react";

export default function AdminDashboard() {
  const [reports, setReports] = useState([
    {
      id: 1,
      title: "Trash near CSE Block",
      description: "Plastic waste piling up near entrance.",
      date: "Jan 12, 2026",
      status: "Pending",
    },
    {
      id: 2,
      title: "Overflowing dumpster near library",
      description: "Bin needs emptying urgently.",
      date: "Jan 10, 2026",
      status: "In Progress",
    },
    {
      id: 3,
      title: "Plastic waste near canteen",
      description: "Food wrappers & cups everywhere.",
      date: "Jan 8, 2026",
      status: "Resolved",
    },
  ]);

  const statusOptions = ["Pending", "In Progress", "Resolved"];

  const updateStatus = (id, newStatus) => {
    setReports((prev) =>
      prev.map((report) =>
        report.id === id ? { ...report, status: newStatus } : report
      )
    );
  };

  return (
    <main className="min-h-screen bg-gradient-to-b from-green-50 to-white px-6 py-12 flex items-start justify-center">
      <section className="w-full max-w-5xl bg-white/95 shadow-lg rounded-2xl border border-green-200 p-6 md:p-10">
        
        <h1 className="text-2xl md:text-3xl font-extrabold text-green-700 text-center">
          Admin Dashboard 🛡
        </h1>
        <p className="text-gray-600 text-center mt-1 mb-8">
          View and update all reported issues on campus.
        </p>

        <div className="overflow-x-auto">
          <table className="w-full border-collapse">
            <thead>
              <tr className="border-b border-green-200 bg-green-50 text-left">
                <th className="py-3 px-4 text-green-800 font-semibold">Report</th>
                <th className="py-3 px-4 text-green-800 font-semibold hidden md:table-cell">Description</th>
                <th className="py-3 px-4 text-green-800 font-semibold">Status</th>
                <th className="py-3 px-4 text-green-800 font-semibold">Change</th>
              </tr>
            </thead>

            <tbody>
              {reports.map((report) => (
                <tr key={report.id} className="border-b border-green-100">
                  
                  <td className="py-3 px-4 text-green-900 font-medium">
                    {report.title}
                    <p className="text-gray-500 text-sm md:hidden">{report.description}</p>
                  </td>

                  <td className="py-3 px-4 text-gray-600 hidden md:table-cell">
                    {report.description}
                  </td>

                  <td className="py-3 px-4">
                    <span
                      className={`px-3 py-1 rounded-full text-sm font-medium border ${
                        report.status === "Resolved"
                          ? "bg-green-100 text-green-700 border-green-300"
                          : report.status === "In Progress"
                          ? "bg-yellow-100 text-yellow-700 border-yellow-300"
                          : "bg-red-100 text-red-700 border-red-300"
                      }`}
                    >
                      {report.status}
                    </span>
                  </td>

                  <td className="py-3 px-4">
                    <select
                      value={report.status}
                      onChange={(e) => updateStatus(report.id, e.target.value)}
                      className="border border-green-300 rounded-md bg-green-50 px-2 py-1 text-sm focus:ring-2 focus:ring-green-500 outline-none"
                    >
                      {statusOptions.map((s) => (
                        <option key={s} value={s}>{s}</option>
                      ))}
                    </select>
                  </td>

                </tr>
              ))}
            </tbody>
          </table>
        </div>

      </section>
    </main>
  );
}

