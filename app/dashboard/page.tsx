"use client";

export default function DashboardPage() {
  return (
    <main className="min-h-screen bg-gray-50 flex flex-col items-center py-12">
      <div className="w-full max-w-4xl bg-white p-8 rounded-2xl shadow-md">
        <h1 className="text-3xl font-bold text-gray-800 text-center mb-8">
          🎯 Dashboard
        </h1>

        {/* Stats Section */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="p-6 bg-purple-50 border border-purple-200 rounded-xl shadow-sm">
            <p className="text-sm text-gray-500">Total Study Blocks</p>
            <p className="text-2xl font-bold text-purple-700">12</p>
          </div>
          <div className="p-6 bg-pink-50 border border-pink-200 rounded-xl shadow-sm">
            <p className="text-sm text-gray-500">Hours Studied</p>
            <p className="text-2xl font-bold text-pink-700">35h</p>
          </div>
          <div className="p-6 bg-blue-50 border border-blue-200 rounded-xl shadow-sm">
            <p className="text-sm text-gray-500">Upcoming Blocks</p>
            <p className="text-2xl font-bold text-blue-700">3</p>
          </div>
        </div>

        {/* Links / Actions */}
        <div className="flex justify-center gap-6">
          <a
            href="/blocks"
            className="px-6 py-3 bg-purple-600 text-white rounded-lg shadow hover:bg-purple-700 transition"
          >
            📅 Manage Study Blocks
          </a>
          <a
            href="/login"
            className="px-6 py-3 bg-gray-200 text-gray-700 rounded-lg shadow hover:bg-gray-300 transition"
          >
            🚪 Logout
          </a>
        </div>
      </div>
    </main>
  );
}
