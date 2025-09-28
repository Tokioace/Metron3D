export type Order = {
  id: string
  created_at: string
  email: string
  part_type: string
  notes: string | null
  price_cents: number
  status: 'created' | 'paid' | 'processing' | 'completed'
  paid: boolean
}

