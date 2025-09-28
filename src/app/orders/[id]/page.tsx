import { createServiceSupabase } from '@/lib/supabase'
import { PhotoUploader } from '@/components/PhotoUploader'
import { ENV } from '@/lib/env'
import { ThreeViewer } from '@/components/ThreeViewer'

export default async function Page({ params, searchParams }: { params: { id: string }, searchParams: Record<string,string|undefined> }) {
  const supabase = createServiceSupabase()
  const { data: order } = await supabase.from('orders').select('*').eq('id', params.id).single()

  const { data: files } = await supabase.storage.from(ENV.SUPABASE_DELIVERABLES_BUCKET).list(params.id, { limit: 100 })

  return (
    <main className="space-y-6">
      <h1 className="text-2xl font-semibold">Bestellung</h1>
      {!order ? (
        <p>Bestellung nicht gefunden.</p>
      ) : (
        <div className="space-y-4">
          <div className="rounded border p-4">
            <div className="grid gap-2 sm:grid-cols-2">
              <div><span className="text-gray-600">ID:</span> {order.id}</div>
              <div><span className="text-gray-600">E-Mail:</span> {order.email}</div>
              <div><span className="text-gray-600">Status:</span> {order.status}{order.paid ? ' (bezahlt)' : ''}</div>
              <div><span className="text-gray-600">Preis:</span> {(order.price_cents/100).toFixed(2)} €</div>
            </div>
            {!order.paid && <PayButton orderId={order.id} price_cents={order.price_cents} email={order.email} />}
          </div>

          <div className="rounded border p-4">
            <h2 className="mb-2 font-medium">Fotos hochladen</h2>
            <PhotoUploader orderId={order.id} />
          </div>

          <div className="rounded border p-4">
            <h2 className="mb-2 font-medium">Downloads</h2>
            <DownloadsList orderId={order.id} fileNames={(files||[]).map(f=>f.name)} />
          </div>

          {(files||[]).some(f => f.name.toLowerCase().endsWith('.stl') || f.name.toLowerCase().endsWith('.3mf')) && (
            <div className="rounded border p-4">
              <h2 className="mb-2 font-medium">3D Vorschau</h2>
              {/* Render the first model file */}
              {(() => {
                const model = (files||[]).find(f => f.name.toLowerCase().endsWith('.stl') || f.name.toLowerCase().endsWith('.3mf'))
                if (!model) return null
                const url = `/api/orders/${order.id}/download?name=${encodeURIComponent(model.name)}`
                return <ThreeViewer modelUrl={url} />
              })()}
            </div>
          )}
        </div>
      )}
    </main>
  )
}

function DownloadsList({ orderId, fileNames }: { orderId: string, fileNames: string[] }) {
  if (!fileNames || fileNames.length === 0) return <p className="text-sm text-gray-600">Noch keine Dateien verfügbar.</p>
  return (
    <ul className="list-disc pl-5">
      {fileNames.map((name) => (
        <li key={name}><a className="text-blue-600 hover:underline" href={`/api/orders/${orderId}/download?name=${encodeURIComponent(name)}`}>{name}</a></li>
      ))}
    </ul>
  )
}

function PayButton({ orderId, price_cents, email }: { orderId: string, price_cents: number, email: string }) {
  async function createSession() {
    const res = await fetch('/api/checkout', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ orderId, price_cents, email }) })
    const data = await res.json()
    if (data.url) {
      window.location.href = data.url
    } else if (data.error) {
      alert(data.error)
    }
  }
  return <button onClick={createSession} className="rounded bg-emerald-600 px-3 py-1.5 text-white">Zur Kasse</button>
}

