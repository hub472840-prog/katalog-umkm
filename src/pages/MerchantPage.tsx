
import { useEffect, useState } from 'react'

import type {
    CreateMerchantInput,
    Merchant,
} from '../types/merchant'

import {
    getmerchant,
    createMerchant,
    deleteMerchant,
} from '../api/merchants'

import MerchantForm from '../components/MerchantForm'
import MerchantList from '../components/Merchantlist'

export default function MerchantPage() {
    const [merchants, setMerchants] = useState<Merchant[]>([])
    const [isLoading, setIsLoading] = useState(true)
    const [errorMessage, setErrorMessage] = useState('')
    const [successMessage, setSuccessMessage] = useState('')
    const [deletingId, setDeletingId] = useState<number | null>(null)

    // READ MERCHANT
    useEffect(() => {
        let ignore = false

        async function loadMerchants() {
            try {
                setIsLoading(true)
                setErrorMessage('')

                const data = await getmerchant()

                if (!ignore) {
                    setMerchants(data)
                }
            } catch (error) {
                if (!ignore) {
                    setErrorMessage(
                        error instanceof Error
                            ? error.message
                            : 'Gagal mengambil data mitra.'
                    )
                }
            } finally {
                if (!ignore) {
                    setIsLoading(false)
                }
            }
        }

        loadMerchants()

        return () => {
            ignore = true
        }
    }, [])

    // CREATE MERCHANT
    async function handleCreateMerchant(input: CreateMerchantInput) {
        try {
            setErrorMessage('')
            setSuccessMessage('')

            const newMerchant: Merchant = await createMerchant(input)

            setMerchants((current) => [
                ...current,
                newMerchant,
            ])

            setSuccessMessage('Mitra berhasil ditambahkan.')
        } catch (error) {
            setErrorMessage(
                error instanceof Error
                    ? error.message
                    : 'Gagal menambahkan mitra.'
            )

            throw error
        }
    }

    // DELETE MERCHANT
    async function handleDeleteMerchant(id: number) {
        if (deletingId !== null) return

        const selectedMerchant = merchants.find(
            (merchant) => merchant.id === id
        )

        if (!selectedMerchant) return

        const confirmed = window.confirm(
            `Apakah kamu yakin ingin menghapus "${selectedMerchant.name}"?`
        )

        if (!confirmed) return

        try {
            setDeletingId(id)
            setErrorMessage('')
            setSuccessMessage('')

            await deleteMerchant(id)

            setMerchants((current) =>
                current.filter((merchant) => merchant.id !== id)
            )

            setSuccessMessage(
                `${selectedMerchant.name} berhasil dihapus.`
            )
        } catch (error) {
            setErrorMessage(
                error instanceof Error
                    ? error.message
                    : 'Gagal menghapus mitra.'
            )
        } finally {
            setDeletingId(null)
        }
    }

    // STATISTICS
    const openCount = merchants.filter(
        (merchant) => merchant.is_open
    ).length

    const closedCount = merchants.length - openCount

    return (
        <section className="merchant-page">

            {/* HEADER */}
            <div className="merchant-hero">
                <div>
                    <span className="merchant-eyebrow">
                        UMKM MANAGEMENT
                    </span>

                    <h1>Direktori Mitra UMKM</h1>

                    <p>
                        Kelola dan pantau seluruh mitra UMKM
                        dalam satu tempat.
                    </p>
                </div>

                <div className="merchant-hero-icon">🏪</div>
            </div>

            {/* STATISTIK */}
            <div className="merchant-stat-grid">
                <div className="merchant-stat-card">
                    <span>Total Mitra</span>
                    <strong>{merchants.length}</strong>
                    <small>Mitra terdaftar</small>
                </div>

                <div className="merchant-stat-card">
                    <span>Sedang Buka</span>
                    <strong>{openCount}</strong>
                    <small>Mitra aktif beroperasi</small>
                </div>

                <div className="merchant-stat-card">
                    <span>Sedang Tutup</span>
                    <strong>{closedCount}</strong>
                    <small>Mitra tidak beroperasi</small>
                </div>
            </div>

            {/* FORM */}
            <div className="merchant-form-wrapper">
                <MerchantForm onSubmit={handleCreateMerchant} />
            </div>

            {/* NOTIFIKASI */}
            {successMessage && (
                <div className="merchant-alert merchant-alert-success">
                    ✓ {successMessage}
                </div>
            )}

            {errorMessage && (
                <div className="merchant-alert merchant-alert-error">
                    ⚠ {errorMessage}
                </div>
            )}

            {/* DAFTAR MERCHANT */}
            {isLoading ? (
                <div className="merchant-loading">
                    <span className="merchant-spinner" />
                    <p>Sedang memuat data mitra...</p>
                </div>
            ) : merchants.length === 0 ? (
                <div className="merchant-empty">
                    <h3>
                        {errorMessage
                            ? 'Data belum dapat ditampilkan'
                            : 'Belum ada mitra UMKM'}
                    </h3>
                    <p>
                        {errorMessage ||
                            'Silakan tambahkan mitra melalui form di atas.'}
                    </p>
                </div>
            ) : (
                <MerchantList
                    merchants={merchants}
                    onDelete={handleDeleteMerchant}
                    deletingId={deletingId}
                />
            )}

        </section>
    )
}
