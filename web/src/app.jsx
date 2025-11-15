import React, { useEffect, useState } from "react";
import MonthBrowser from "./components/MonthBrowser";
import SheetForm from "./components/SheetForm";

const API = import.meta.env.VITE_API_BASE || "http://localhost:4000";

export default function App() {
  const [months, setMonths] = useState([]);
  const [files, setFiles] = useState([]);
  const [selectedMonth, setSelectedMonth] = useState(null);
  const [selectedFile, setSelectedFile] = useState(null);

  useEffect(() => {
    fetch(`${API}/api/months`)
      .then((r) => r.json())
      .then(setMonths);
  }, []);

  const openMonth = async (monthId) => {
    setSelectedFile(null);
    setSelectedMonth(monthId);

    const res = await fetch(`${API}/api/months/${monthId}/files`);
    const data = await res.json();
    setFiles(data);
  };

  return (
    <div className="max-w-md mx-auto p-5">
      <h1 className="text-3xl font-bold mb-6 text-center">
        📦 Shipment Entry
      </h1>

      {!selectedMonth && (
        <div className="card">
          <MonthBrowser months={months} onOpen={openMonth} />
        </div>
      )}

      {selectedMonth && !selectedFile && (
        <div className="card">
          <button className="btn-back" onClick={() => setSelectedMonth(null)}>
            ← Back
          </button>

          <h2 className="text-xl font-bold mb-4">
            Files for {selectedMonth}
          </h2>

          {files.length === 0 && (
            <p className="text-gray-500">No files found.</p>
          )}

          <div className="space-y-3">
            {files.map((f) => (
              <button
                key={f.id}
                onClick={() => setSelectedFile(f)}
                className="p-4 w-full bg-blue-50 border rounded-lg text-left font-medium hover:bg-blue-100"
              >
                {f.title}
              </button>
            ))}
          </div>
        </div>
      )}

      {selectedFile && (
        <div className="card">
          <button className="btn-back" onClick={() => setSelectedFile(null)}>
            ← Back
          </button>

          <h2 className="text-xl font-bold mb-4">{selectedFile.title}</h2>

          <SheetForm file={selectedFile} apiBase={API} />
        </div>
      )}
    </div>
  );
}