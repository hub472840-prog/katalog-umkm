import type { Merchant } from '../types/merchant'
import MerchantCard from './Merchantcard'

interface MerchantListProps {
    merchants: Merchant[]
    onDelete: (id: number) => void
    deletingId: number | null
}

function MerchantList({
    merchants,
    onDelete,
    deletingId,
}: MerchantListProps) {
    return (
        <div className="merchant-list">
            {merchants.map((merchant) => (
                <MerchantCard
                    key={merchant.id}
                    merchant={merchant}
                    onDelete={onDelete}
                    isDeleting={deletingId === merchant.id}
                />
            ))}
        </div>
    )
}

export default MerchantList