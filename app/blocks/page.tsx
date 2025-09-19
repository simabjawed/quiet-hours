"use client";
import { useState } from "react";

export default function BlocksPage() {
  const [start, setStart] = useState("");
  const [end, setEnd] = useState("");
  const [blocks, setBlocks] = useState<{ start: string; end: string }[]>([]);

  const saveBlock = () => {
    setBlocks([...blocks, { start, end }]);
    setStart("");
    setEnd("");
  };

  return (
    <main className="min-h-screen bg-gray-50 flex flex-col items-center py-12">
      <div className="w-full max-w-lg bg-white p-8 rounded-2xl shadow-md">
        <h1 className="text-2xl font-bold text-gray-800 mb-6 text-center">
          📅 Your Study Blocks
        </h1>
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700">
              Start Time
            </label>
            <input
              type="datetime-local"
              className="mt-1 w-full rounded-lg border-gray-300 shadow-sm focus:border-purple-500 focus:ring focus:ring-purple-300 focus:ring-opacity-50"
              value={start}
              onChange={(e) => setStart(e.target.value)}
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700">
              End Time
            </label>
            <input
              type="datetime-local"
              className="mt-1 w-full rounded-lg border-gray-300 shadow-sm focus:border-purple-500 focus:ring focus:ring-purple-300 focus:ring-opacity-50"
              value={end}
              onChange={(e) => setEnd(e.target.value)}
            />
          </div>
          <button
            onClick={saveBlock}
            className="w-full bg-purple-600 text-white py-2 px-4 rounded-lg hover:bg-purple-700 transition"
          >
            Save Block
          </button>
        </div>

        {blocks.length > 0 && (
          <div className="mt-8 space-y-3">
            {blocks.map((b, i) => (
              <div
                key={i}
                className="p-4 bg-purple-50 border border-purple-200 rounded-lg shadow-sm"
              >
                <p className="text-sm text-gray-600">
                  <strong>Start:</strong> {b.start}
                </p>
                <p className="text-sm text-gray-600">
                  <strong>End:</strong> {b.end}
                </p>
              </div>
            ))}
          </div>
        )}
      </div>
    </main>
  );
}
