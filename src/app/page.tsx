export default function Page() {
  return (
    <main className="space-y-8">
      <section className="rounded-lg border p-6">
        <h1 className="text-3xl font-bold">Willkommen bei Metron3D</h1>
        <p className="mt-2 text-gray-600">Bestellen Sie 3D-Modelle, laden Sie Fotos hoch und verfolgen Sie den Status.</p>
        <div className="mt-6">
          <a href="/order/new" className="inline-flex items-center rounded bg-black px-4 py-2 text-white hover:opacity-90">Neue Bestellung</a>
        </div>
      </section>
    </main>
  )
}

