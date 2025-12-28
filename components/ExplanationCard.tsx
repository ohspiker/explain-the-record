export default function ExplanationCard({
  explanation,
}: {
  explanation: string
}) {
  if (!explanation) return null

  return (
    <div className="mt-6 border rounded p-4 bg-gray-50 whitespace-pre-wrap">
      {explanation}
    </div>
  )
}
