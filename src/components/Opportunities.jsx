export default function Opportunities({ opportunities }) {
  return (
    <div className="bg-white p-4 rounded shadow">
      <h2 className="text-lg font-semibold mb-2">Opportunities</h2>
      {opportunities.length === 0 ? (
        <p className="text-sm text-gray-500">No opportunities yet.</p>
      ) : (
        <table className="w-full text-sm">
          <thead>
            <tr className="text-left border-b">
              <th className="p-1">Name</th>
              <th className="p-1">Stage</th>
              <th className="p-1">Amount</th>
              <th className="p-1">Account</th>
            </tr>
          </thead>
          <tbody>
            {opportunities.map((opp) => (
              <tr key={opp.id} className="border-b">
                <td className="p-1">{opp.name}</td>
                <td className="p-1">{opp.stage}</td>
                <td className="p-1">{opp.amount || "-"}</td>
                <td className="p-1">{opp.accountName}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  )
}
