'use client'

import { useState } from 'react'

type UploadResponse = { uploadUrl: string; objectKey: string }

export function PhotoUploader({ orderId, max = 5 }: { orderId: string; max?: number }) {
  const [files, setFiles] = useState<File[]>([])
  const [uploading, setUploading] = useState(false)
  const [uploaded, setUploaded] = useState<string[]>([])

  async function handleSelect(e: React.ChangeEvent<HTMLInputElement>) {
    if (!e.target.files) return
    const newFiles = Array.from(e.target.files).slice(0, max)
    setFiles(newFiles)
  }

  async function uploadAll() {
    setUploading(true)
    try {
      const uploadedKeys: string[] = []
      for (const file of files) {
        const res = await fetch(`/api/orders/${orderId}/upload-url`, { method: 'POST' })
        if (!res.ok) throw new Error('Failed to get upload URL')
        const { uploadUrl, objectKey } = (await res.json()) as UploadResponse

        const formData = new FormData()
        formData.append('file', file)
        const uploadRes = await fetch(uploadUrl, { method: 'POST', body: formData })
        if (!uploadRes.ok) throw new Error('Upload failed')
        uploadedKeys.push(objectKey)
      }
      setUploaded(uploadedKeys)
    } finally {
      setUploading(false)
    }
  }

  return (
    <div className="space-y-2">
      <input type="file" multiple accept="image/*" onChange={handleSelect} />
      <button
        disabled={uploading || files.length === 0}
        onClick={uploadAll}
        className="rounded bg-black px-3 py-1.5 text-white disabled:opacity-50"
      >
        {uploading ? 'Lade hoch…' : `Hochladen (${files.length}/${max})`}
      </button>
      {uploaded.length > 0 && (
        <p className="text-sm text-green-700">{uploaded.length} Dateien hochgeladen.</p>
      )}
    </div>
  )
}

