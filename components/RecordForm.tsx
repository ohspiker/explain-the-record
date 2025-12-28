"use client"

import { useState } from "react"

export default function RecordForm({
  onExplain,
}: {
  onExplain: (data: any) => void
}) {
  const [recordText, setRecordText] = useState("")
  const [recordType, setRecordType] = useState("")
  const [location, setLocation] = useState("")
  const [year, setYear] = useState("")
  const [loading, setLoading] = useState(false)

  async function handleSubmit() {
    setLoading(true)

    const res = await fetch("/api/explain", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        recordText,
        recordType,
        location,
        year,
      }),
    })

    const data = await res.json()
    onExplain(data.explanation)
    setLoading(false)
  }

  return (
    <div className="space-y-4">
      <textarea
        className="w-full border p-3 rounded"
        rows={6}
        placeholder="Paste the historical record text here…"
        value={recordText}
        onChange={(e) => setRecordText(e.target.value)}
      />

      <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
        <input
          className="border p-2 rounded"
          placeholder="Record type (e.g. census)"
          value={recordType}
          onChange={(e) => setRecordType(e.target.value)}
        />
        <input
          className="border p-2 rounded"
          placeholder="Location"
          value={location}
          onChange={(e) => setLocation(e.target.value)}
        />
        <input
          className="border p-2 rounded"
          placeholder="Approx. year"
          value={year}
          onChange={(e) => setYear(e.target.value)}
        />
      </div>

      <button
        onClick={handleSubmit}
        disabled={loading}
        className="bg-black text-white px-4 py-2 rounded"
      >
        {loading ? "Explaining…" : "Explain this record"}
      </button>
    </div>
  )
}
