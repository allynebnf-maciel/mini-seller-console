import { useState, useEffect } from 'react'

export default function LeadList({ leads, onSelect }) {
  const [query, setQuery] = useState('')
  const [statusFilter, setStatusFilter] = useState(localStorage.getItem('statusFilter') || '')
  const [sortDesc, setSortDesc] = useState(localStorage.getItem('sortDesc') === 'true')

  useEffect(() => {
    localStorage.setItem('statusFilter', statusFilter)
    localStorage.setItem('sortDesc', sortDesc)
  }, [statusFilter, sortDesc])

  let filtered = leads.filter(
    (lead) =>
      lead.name.toLowerCase().includes(query.toLowerCase()) ||
      lead.company.toLowerCase().includes(query.toLowerCase())
  )

  if (statusFilter) {
    filtered = filtered.filter((lead) => lead.status === statusFilter)
  }

  if (sortDesc) {
    filtered = [...filtered].sort((a, b) => b.score - a.score)
  }

  return (
    <div className="bg-white p-4 rounded shadow">
      <h2 className="text-lg font-semibold mb-2">Leads</h2>
      <input
        className="border p-1 mb-2 w-full"
        placeholder="Search by name/company"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
      />
      <select
        className="border p-1 mb-2 w-full"
        value={statusFilter}
        onChange={(e) => setStatusFilter(e.target.value)}
      >
        <option value="">All statuses</option>
        <option value="New">New</option>
        <option value="Contacted">Contacted</option>
        <option value="Qualified">Qualified</option>
      </select>
      <button
        className="bg-blue-500 text-white px-2 py-1 rounded mb-2"
        onClick={() => setSortDesc(!sortDesc)}
      >
        Sort by Score {sortDesc ? "↓" : "↑"}
      </button>
      <ul className="divide-y">
        {filtered.map((lead) => (
          <li
            key={lead.id}
            className="p-2 hover:bg-gray-100 cursor-pointer"
            onClick={() => onSelect(lead)}
          >
            <div className="font-medium">{lead.name}</div>
            <div className="text-sm text-gray-500">{lead.company}</div>
          </li>
        ))}
      </ul>
    </div>
  )
}
