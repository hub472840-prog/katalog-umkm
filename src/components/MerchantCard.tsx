
import type { Merchant } from '../types/merchant'
import { formatMinOrder } from '../utils/merchantFormat'
import StatusBadge from './StatusBadge'

interface MerchantCardProps {
    merchant: Merchant
    onDelete: (id: number) => void
    isDeleting: boolean
}

const TIER_BADGE = {
    verified: { label: 'Verified', variant: 'success' },
    unggulan: { label: 'Unggulan', variant: 'warning' },
    reguler: { label: 'Reguler', variant: 'neutral' },
} as const

function MerchantCard({
    merchant,
    onDelete,
    isDeleting,
}: MerchantCardProps) {
    const tier = TIER_BADGE[merchant.tier]

    return (
        <article className="merchant-card">
            <div className="merchant-card-top">
                <div className="merchant-badges">
                    <StatusBadge
                        label={merchant.is_open ? 'Buka' : 'Tutup'}
                        variant={merchant.is_open ? 'success' : 'danger'}
                    />

                    <StatusBadge
                        label={tier.label}
                        variant={tier.variant}
                    />
                </div>

                <button
                    type="button"
                    className="merchant-delete-button"
                    onClick={() => onDelete(merchant.id)}
                    disabled={isDeleting}
                    aria-label={`Hapus ${merchant.name}`}
                    title="Hapus mitra"
                >
                    {isDeleting ? 'Menghapus...' : 'Hapus'}
                </button>
            </div>

            <div className="merchant-card-content">
                <div className="merchant-avatar">
                    {merchant.name.charAt(0).toUpperCase()}
                </div>

                <h3 className="merchant-name">{merchant.name}</h3>

                <p className="merchant-city">
                    <span aria-hidden="true">📍</span> {merchant.city}
                </p>
            </div>

            <div className="merchant-card-details">
                <div className="merchant-detail">
                    <span>Rating</span>
                    <strong>⭐ {merchant.rating.toFixed(1)}</strong>
                </div>

                <div className="merchant-detail">
                    <span>Minimal order</span>
                    <strong>{formatMinOrder(merchant.min_order)}</strong>
                </div>
            </div>

            {merchant.promo_text && (
                <p className="promo-box">
                    <span aria-hidden="true">🎁</span>
                    {' '}{merchant.promo_text}
                </p>
            )}
        </article>
    )
}

export default MerchantCard
