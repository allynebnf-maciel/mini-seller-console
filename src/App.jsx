import { useState, useEffect } from 'react'
import leadsData from './leads.json'
import LeadList from './components/LeadList'
import LeadDetail from './components/LeadDetail'
import Opportunities from './components/Opportunities'

export default function App() {
  const [leads, setLeads] = useState([])
  const [selectedLead, setSelectedLead] = useState(null)
  const [opportunities, setOpportunities] = useState([])
  const [error, setError] = useState(null)

  useEffect(() => {
    setTimeout(() => {
      try {
        setLeads(leadsData)
      } catch (err) {
        setError("Failed to load leads")
      }
    }, 500)
  }, [])

  const updateLead = (id, updatedFields) => {
    setLeads((prev) =>
      prev.map((lead) =>
        lead.id === id ? { ...lead, ...updatedFields } : lead
      )
    )
  }

  const convertToOpportunity = (lead) => {
    const newOpp = {
      id: Date.now(),
      name: lead.name,
      stage: "New",
      amount: null,
      accountName: lead.company,
    }

    setOpportunities((prev) => [...prev, newOpp])

    setTimeout(() => {
      if (Math.random() < 0.2) {
        setOpportunities((prev) =>
          prev.filter((opp) => opp.id !== newOpp.id)
        )
        alert("Failed to convert lead. Rolled back.")
      }
    }, 1000)
  }

  if (error) return <div className="p-4 text-red-500">{error}</div>
  if (!leads.length) return <div className="p-4">Loading leads...</div>

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <h1 className="text-2xl font-bold mb-4">Mini Seller Console</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <LeadList leads={leads} onSelect={setSelectedLead} />
        <Opportunities opportunities={opportunities} />
      </div>
      {selectedLead && (
        <LeadDetail
          lead={selectedLead}
          onClose={() => setSelectedLead(null)}
          onSave={updateLead}
          onConvert={convertToOpportunity}
        />
      )}
    </div>
  )
}
