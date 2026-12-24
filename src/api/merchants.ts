import type {
    CreateMerchantInput,
    Merchant,
    UpdateMerchantInput,
} from '../types/merchant'

import request from './http'

export async function getmerchant(): Promise<Merchant[]> {
    return request<Merchant[]>({
        method: 'GET',
        url: '/merchants',
    })
}

export async function createMerchant(
    input: CreateMerchantInput,
): Promise<Merchant> {
    return request<Merchant>({
        method: 'POST',
        url: '/merchants',
        data: input,
    })
}

export async function updateMerchant(
    id: number,
    data: UpdateMerchantInput,
): Promise<Merchant> {
    return request<Merchant>({
        method: 'PATCH',
        url: `/merchants/${id}`,
        data,
    })
}

// Menghapus mitra
export async function deleteMerchant(id: number): Promise<void> {
    return request<void>({
        method: 'DELETE',
        url: `/merchants/${id}`,
    })
}