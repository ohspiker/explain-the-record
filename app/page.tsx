import RecordForm from "@/components/RecordForm"
import ExplanationCard from "@/components/ExplanationCard"
import { useState } from "react"

export default function Home() {
  const [explanation, setExplanation] = useState("")

  return (
    <main className="max-w-3xl mx-auto p-6">
      <h1 className="text-3xl font-bold mb-2">
        Explain This Historical Record
      </h1>

      <p className="text-gray-600 mb-6">
        Paste a historical document and get a careful, plain-language
        explanation. No guessing. No invented facts.
      </p>

      <RecordForm onExplain={setExplanation} />
      <ExplanationCard explanation={explanation} />
    </main>
  )
}
