// src/data/products.ts
import type { product } from '../types/product'

export const products: product[] = [
    {
        id: 1,
        name: 'Keripik Tempe Original',
        description: 'Keripik tempe renyah tanpa pengawet, kemasan 250 gram.',
        price: 18000,
        stock: 120,
        status: 'active',
        category_id: 1,
        marchant_name: 'Dapur Bu Sari',
        craated_at: '2026-01-12T08:00:00Z',
    },
    {
        id: 5,
        name: 'Kerudung Segi Empat Motif',
        description: 'Kerudung voal segi empat, motif bunga.',
        price: 65000,
        stock: 0, // Stok habis untuk menguji tampilan conditional rendering
        status: 'active',
        category_id: 3,
        marchant_name: 'Butik Kirana',
        craated_at: '2026-02-25T09:00:00Z',
    },
    {
        id: 3,
        name: 'Brownies Kukus Cokelat',
        description: 'Brownies kukus lembut, satu loyang isi 8 potong.',
        price: 35000,
        stock: 25,
        status: 'draf',
        category_id: 1,
        marchant_name: 'Kue Mbak Rina',
        craated_at: '2026-01-20T10:00:00Z',
    },
]