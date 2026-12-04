
import type { Merchant } from '../types/merchant';
import { formatMinOrder } from '../utils/merchantformat';
import StatusBadge from './StatusBadge';
import RatingLabel from './RatingLabel';

interface MerchantCardProps {
  merchant: Merchant;
}
 

export default function MerchantCard({ merchant }: MerchantCardProps) {
  const tierLabel = {
    verified: 'Verified',
    unggulan: 'Unggulan',
    reguler: 'Reguler',
  };

  const tierVariant = {
    verified: 'success',
    unggulan: 'warning',
    reguler: 'neutral',
  } as const;

  return (
    <article
      className={`merchant-card ${
        merchant.is_open ? '' : 'merchant-closed'
      }`}
    >
      <div className="merchant-card-header">
        <div className="merchant-avatar">
          {merchant.name.charAt(0).toUpperCase()}
        </div>

        <StatusBadge
          label={merchant.is_open ? 'Buka' : 'Tutup'}
          variant={merchant.is_open ? 'success' : 'danger'}
        />
      </div>

      <h2>{merchant.name}</h2>
      <p className="merchant-city">📍 {merchant.city}</p>

      <div className="merchant-tier">
        <StatusBadge
          label={tierLabel[merchant.tier]}
          variant={tierVariant[merchant.tier]}
        />
      </div>

      <div className="merchant-rating">
        ⭐ {merchant.rating.toFixed(1)} / 5.0
      </div>

      <RatingLabel rating={merchant.rating} />

      <p className="merchant-order">
        {formatMinOrder(merchant.min_order)}
      </p>

      {merchant.promo_text && (
        <div className="promo-box">
          <strong>🎉 Promo Spesial</strong>
          <p>{merchant.promo_text}</p>
        </div>
      )}
    </article>
  );
}
