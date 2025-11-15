import React from "react";

export default function MonthBrowser({ months, onOpen }) {
  return (
    <div>
      <h2 className="text-xl font-bold mb-4">Select Month</h2>

      <div className="grid grid-cols-2 gap-3">
        {months.map((m) => (
          <button
            key={m.id}
            onClick={() => onOpen(m.id)}
            className="p-4 bg-blue-600 text-white rounded-lg font-semibold shadow hover:bg-blue-700"
          >
            {m.label}
          </button>
        ))}
      </div>
    </div>
  );
}