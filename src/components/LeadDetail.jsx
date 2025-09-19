import { useState } from 'react'

export default function LeadDetail({ lead, onClose, onSave, onConvert }) {
  const [email, setEmail] = useState(lead.email)
  const [status, setStatus] = useState(lead.status)
  const [error, setError] = useState(null)

  const validateEmail = (email) => /\S+@\S+\.\S+/.test(email)

  const handleSave = () => {
    if (!validateEmail(email)) {
      setError("Invalid email format")
      return
    }
    onSave(lead.id, { email, status })
    onClose()
  }

  return (
    <div className="fixed inset-0 bg-black bg-opacity-30 flex justify-end">
      <div className="bg-white w-96 p-4 shadow-lg">
        <h2 className="text-xl font-bold mb-2">{lead.name}</h2>
        <p className="text-sm mb-4">{lead.company}</p>
        <label className="block mb-2">
          Email
          <input
            className="border p-1 w-full"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </label>
        <label className="block mb-2">
          Status
          <select
            className="border p-1 w-full"
            value={status}
            onChange={(e) => setStatus(e.target.value)}
          >
            <option value="New">New</option>
            <option value="Contacted">Contacted</option>
            <option value="Qualified">Qualified</option>
          </select>
        </label>
        {error && <div className="text-red-500 mb-2">{error}</div>}
        <div className="flex gap-2">
          <button
            className="bg-green-500 text-white px-3 py-1 rounded"
            onClick={handleSave}
          >
            Save
          </button>
          <button
            className="bg-gray-300 px-3 py-1 rounded"
            onClick={onClose}
          >
            Cancel
          </button>
          <button
            className="bg-blue-500 text-white px-3 py-1 rounded ml-auto"
            onClick={() => onConvert(lead)}
          >
            Convert to Opportunity
          </button>
        </div>
      </div>
    </div>
  )
}
