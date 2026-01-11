"use client";

export default function TrackPage() {

  // TEMP DATA – replace with API later
  const reports = [
    {
      id: 1,
      title: "Trash near CSE Block",
      date: "Jan 12, 2026",
      status: "Pending",
    },
    {
      id: 2,
      title: "Overflowing dumpster near library",
      date: "Jan 10, 2026",
      status: "In Progress",
    },
    {
      id: 3,
      title: "Plastic waste near canteen",
      date: "Jan 8, 2026",
      status: "Resolved",
    },
  ];

  const getStatusColor = (status) => {
    if (status === "Resolved") return "bg-green-100 text-green-700 border-green-300";
    if (status === "In Progress") return "bg-yellow-100 text-yellow-700 border-yellow-300";
    return "bg-red-100 text-red-700 border-red-300"; // Pending
  };

  return (
    <main className="min-h-screen bg-gradient-to-b from-green-50 to-white px-6 py-12 flex items-center justify-center">
      <section className="w-full max-w-3xl bg-white/95 shadow-lg rounded-2xl border border-green-200 p-6 md:p-10">
        
        <h1 className="text-2xl md:text-3xl font-extrabold text-green-700 text-center">
          Track Your Reports 📍
        </h1>
        <p className="text-gray-600 text-center mt-1 mb-8">
          Check the status of cleanliness issues you have submitted.
        </p>

        {reports.length === 0 ? (
          <p className="text-center text-gray-500">No reports yet.</p>
        ) : (
          <div className="flex flex-col gap-5">
            {reports.map((report) => (
              <div 
                key={report.id}
                className="border border-green-200 rounded-xl px-4 py-4 shadow-sm bg-green-50"
              >
                <div className="flex justify-between items-center">
                  
                  {/* Title + Date */}
                  <div>
                    <h3 className="text-lg font-semibold text-green-800">
                      {report.title}
                    </h3>
                    <p className="text-gray-500 text-sm">{report.date}</p>
                  </div>

                  {/* STATUS BADGE */}
                  <span
                    className={`text-sm font-medium px-3 py-1 rounded-full border ${getStatusColor(
                      report.status
                    )}`}
                  >
                    {report.status}
                  </span>

                </div>
              </div>
            ))}
          </div>
        )}
      </section>
    </main>
  );
}

