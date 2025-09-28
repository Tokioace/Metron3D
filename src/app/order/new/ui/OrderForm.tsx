'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'

export default function OrderForm() {
  const [email, setEmail] = useState('')
  const [partType, setPartType] = useState('')
  const [notes, setNotes] = useState('')
  const [priceCents, setPriceCents] = useState(1999)
  const [loading, setLoading] = useState(false)
  const router = useRouter()

  async function createOrder() {
    setLoading(true)
    try {
      const res = await fetch('/api/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, part_type: partType, notes, price_cents: priceCents }),
      })
      const json = await res.json()
      if (!res.ok) throw new Error(json.error || 'Fehler')
      const order = json.order
      router.push(`/orders/${order.id}`)
    } catch (e: any) {
      alert(e.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="space-y-4 rounded border p-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="space-y-1">
          <span className="text-sm text-gray-600">E-Mail</span>
          <input value={email} onChange={e=>setEmail(e.target.value)} type="email" className="w-full rounded border px-3 py-2" />
        </label>
        <label className="space-y-1">
          <span className="text-sm text-gray-600">Teil-Typ</span>
          <input value={partType} onChange={e=>setPartType(e.target.value)} className="w-full rounded border px-3 py-2" />
        </label>
      </div>
      <label className="block space-y-1">
        <span className="text-sm text-gray-600">Notizen</span>
        <textarea value={notes} onChange={e=>setNotes(e.target.value)} className="w-full rounded border px-3 py-2" />
      </label>
      <label className="block space-y-1">
        <span className="text-sm text-gray-600">Preis (Cent)</span>
        <input value={priceCents} onChange={e=>setPriceCents(parseInt(e.target.value||'0',10))} type="number" className="w-full rounded border px-3 py-2" />
      </label>
      <button onClick={createOrder} disabled={loading} className="rounded bg-black px-4 py-2 text-white disabled:opacity-50">
        {loading ? 'Erstelle…' : 'Bestellung erstellen'}
      </button>
    </div>
  )
}

