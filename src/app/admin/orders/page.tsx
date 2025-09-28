import { createServiceSupabase } from '@/lib/supabase'

export const revalidate = 0

export default async function Page() {
  const supabase = createServiceSupabase()
  const { data: orders } = await supabase.from('orders').select('*').order('created_at', { ascending: false }).limit(100)
  return (
    <main className="space-y-6">
      <h1 className="text-2xl font-semibold">Admin · Orders</h1>
      <table className="min-w-full text-sm">
        <thead>
          <tr className="text-left">
            <th className="px-2 py-1">ID</th>
            <th className="px-2 py-1">E-Mail</th>
            <th className="px-2 py-1">Preis</th>
            <th className="px-2 py-1">Status</th>
            <th className="px-2 py-1">Datum</th>
          </tr>
        </thead>
        <tbody>
          {(orders||[]).map(o => (
            <tr key={o.id} className="border-t">
              <td className="px-2 py-1"><a className="text-blue-600 hover:underline" href={`/orders/${o.id}`}>{o.id.slice(0,8)}…</a></td>
              <td className="px-2 py-1">{o.email}</td>
              <td className="px-2 py-1">{(o.price_cents/100).toFixed(2)} €</td>
              <td className="px-2 py-1">{o.status}{o.paid?' (paid)':''}</td>
              <td className="px-2 py-1">{new Date(o.created_at).toLocaleString()}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </main>
  )
}

