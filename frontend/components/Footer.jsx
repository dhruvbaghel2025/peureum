export default function Footer() {
  return (
    <footer className="w-full bg-white text-gray-700 pt-12 pb-6 mt-24 border-t border-green-200">
      <div className="max-w-6xl mx-auto px-6 text-center">

        {/* Title */}
        <h3 className="text-lg md:text-xl font-semibold tracking-wide text-green-700">
          PEUREUM — Clean Campus Initiative
        </h3>

        <p className="mt-1 text-gray-500 text-sm md:text-base">
          Clean spaces. Better lives.
        </p>

        {/* Highlight Sections */}
        <div className="mt-10 grid grid-cols-2 md:grid-cols-4 gap-4">
          
          <div className="rounded-xl p-4 bg-green-50 border border-green-200 hover:border-green-400 shadow-sm transition">
            👤 
            <p className="font-semibold text-green-700 mt-1">Citizens</p>
            <p className="text-xs text-gray-600">Reporting responsibly</p>
          </div>

          <div className="rounded-xl p-4 bg-green-50 border border-green-200 hover:border-green-400 shadow-sm transition">
            🧹 
            <p className="font-semibold text-green-700 mt-1">Workers</p>
            <p className="text-xs text-gray-600">Cleaning the ground</p>
          </div>

          <div className="rounded-xl p-4 bg-green-50 border border-green-200 hover:border-green-400 shadow-sm transition">
            💻 
            <p className="font-semibold text-green-700 mt-1">Developers</p>
            <p className="text-xs text-gray-600">Building tools</p>
          </div>

          <div className="rounded-xl p-4 bg-green-50 border border-green-200 hover:border-green-400 shadow-sm transition">
            🌱 
            <p className="font-semibold text-green-700 mt-1">Campus</p>
            <p className="text-xs text-gray-600">Cleaner together</p>
          </div>
        </div>

        {/* Bottom strip */}
        <div className="mt-10 text-gray-500 text-xs md:text-sm border-t border-green-200 pt-4">
          © {new Date().getFullYear()}
          <span className="text-green-700 font-semibold"> PEUREUM</span> — Smart Campus Initiative
        </div>

      </div>
    </footer>
  );
}
