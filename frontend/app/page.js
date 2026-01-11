export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-green-50 to-white">
  
      
      {/* HERO */}
      <section className="max-w-6xl mx-auto text-center py-20 md:py-28 px-4 md:px-6">
        <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-green-700 leading-snug md:leading-tight">
          Keep Our Campus Clean 🌿
        </h1>

        <p className="text-sm sm:text-base md:text-lg text-gray-600 mt-4 max-w-2xl mx-auto">
          Report garbage or cleanliness issues around campus. 
          Help make Peureum cleaner, greener and healthier!
        </p>

        <div className="mt-8 flex flex-col sm:flex-row justify-center gap-4">
          <a 
            href="/report"
            className="px-6 py-3 w-full sm:w-auto bg-green-600 text-white rounded-lg font-medium hover:bg-green-700 transition text-center"
          >
            Report a Spot
          </a>

          <a 
            href="/track"
            className="px-6 py-3 w-full sm:w-auto border border-green-600 text-green-700 rounded-lg font-medium hover:bg-green-50 transition text-center"
          >
            Track Reports
          </a>
        </div>
      </section>

      {/* STATS */}
      <section className="bg-green-100 py-14 md:py-16 border-t border-green-200">
        <div className="max-w-6xl mx-auto px-4 md:px-6 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8 text-center">
          
          <div>
            <h2 className="text-3xl md:text-4xl font-bold text-green-800">
              120+
            </h2>
            <p className="text-gray-600 text-sm md:text-base mt-1">
              Reports Submitted
            </p>
          </div>

          <div>
            <h2 className="text-3xl md:text-4xl font-bold text-green-800">
              98
            </h2>
            <p className="text-gray-600 text-sm md:text-base mt-1">
              Cleanups Completed
            </p>
          </div>

          <div>
            <h2 className="text-3xl md:text-4xl font-bold text-green-800">
              50+
            </h2>
            <p className="text-gray-600 text-sm md:text-base mt-1">
              Active Volunteers
            </p>
          </div>

        </div>
      </section>

    </main>
  );
}
