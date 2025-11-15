import React, { useState } from "react";

export default function SheetForm({ file, apiBase }) {
  const [form, setForm] = useState({
    date: "",
    courierNo: "",
    destination: "",
    weightText: "",
    transportMode: "surface",
    amount: ""
  });

  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState(null);

  const onChange = (e) =>
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));

  const submit = async (e) => {
    e.preventDefault();
    setBusy(true);
    setMsg(null);

    try {
      const res = await fetch(`${apiBase}/api/submit`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...form, fileId: file.id }),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error || JSON.stringify(data));

      setMsg({ type: "success", text: `Added Successfully (Serial #${data.serial})` });

      setForm({
        date: "",
        courierNo: "",
        destination: "",
        weightText: "",
        transportMode: "surface",
        amount: "",
      });
    } catch (err) {
      setMsg({ type: "error", text: err.message });
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="card">
      <form onSubmit={submit} className="space-y-5">

        <div className="form-row">
          <label className="field-label" htmlFor="date">Date</label>
          <div className="field-control">
            <input
              id="date"
              name="date"
              className="field-input"
              placeholder="dd/mm/yyyy or yyyy-mm-dd"
              value={form.date}
              onChange={onChange}
              required
            />
            <div className="field-help">Format: dd/mm/yyyy or yyyy-mm-dd</div>
          </div>
        </div>

        <div className="form-row">
          <label className="field-label" htmlFor="courierNo">Courier No</label>
          <div className="field-control">
            <input
              id="courierNo"
              name="courierNo"
              className="field-input"
              value={form.courierNo}
              onChange={onChange}
              required
            />
          </div>
        </div>

        <div className="form-row">
          <label className="field-label" htmlFor="destination">Destination</label>
          <div className="field-control">
            <input
              id="destination"
              name="destination"
              className="field-input"
              value={form.destination}
              onChange={onChange}
              required
            />
          </div>
        </div>

        <div className="form-row">
          <label className="field-label" htmlFor="weightText">Weight</label>
          <div className="field-control">
            <input
              id="weightText"
              name="weightText"
              className="field-input"
              placeholder="Example: 1kg 200g"
              value={form.weightText}
              onChange={onChange}
              required
            />
            <div className="field-help">Accepts: 1kg 200g, 200g, 2kg</div>
          </div>
        </div>

        <div className="form-row">
          <label className="field-label" htmlFor="transportMode">Mode</label>
          <div className="field-control">
            <select
              id="transportMode"
              name="transportMode"
              className="field-input"
              value={form.transportMode}
              onChange={onChange}
            >
              <option value="surface">Surface</option>
              <option value="air">Air</option>
            </select>
          </div>
        </div>

        <div className="form-row">
          <label className="field-label" htmlFor="amount">Amount</label>
          <div className="field-control">
            <input
              id="amount"
              name="amount"
              type="number"
              className="field-input"
              value={form.amount}
              onChange={onChange}
              required
            />
          </div>
        </div>

        <button className="btn-primary" disabled={busy}>
          {busy ? "Submitting..." : "Submit"}
        </button>

        {msg && (
          <div
            className={`p-3 rounded-lg ${
              msg.type === "error"
                ? "bg-red-100 text-red-700"
                : "bg-green-100 text-green-700"
            }`}
          >
            {msg.text}
          </div>
        )}
      </form>
    </div>
  );
}