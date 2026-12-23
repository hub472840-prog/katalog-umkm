export type MerchantTier = 'reguler'| 'unggulan' | 'verified'

export interface Merchant {
  id: number
  name: string
  city: string
  is_open: boolean
  tier: 'verified' | 'unggulan' | 'reguler'
  rating: number
  min_order: number
  promo_text?: string
}

export type CreateMerchantInput = Omit<Merchant, 'id'>
export type UpdateMerchantInput = Partial<CreateMerchantInput>
