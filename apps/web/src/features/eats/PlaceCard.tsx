import RetroCard from '../../components/RetroCard';
import type { Place } from '../../lib/mockPlaces';

interface PlaceCardProps {
  place: Place;
  onSelect: (place: Place) => void;
}

function getPriceRange(place: Place): string {
  if (place.items.length === 0) {
    return place.avgCostForTwo > 0 ? `Avg Rs. ${place.avgCostForTwo} for two` : 'Free';
  }
  const prices = place.items.map((item) => item.priceInr);
  const min = Math.min(...prices);
  const max = Math.max(...prices);
  return min === max ? `Rs. ${min}` : `Rs. ${min} - Rs. ${max}`;
}

export default function PlaceCard({ place, onSelect }: PlaceCardProps) {
  return (
    <button
      type="button"
      onClick={() => onSelect(place)}
      className="w-full text-left focus-visible:outline-none"
    >
      <RetroCard
        as="article"
        className="h-full cursor-pointer transition-transform hover:-translate-y-0.5"
      >
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
          <span className="badge text-ink uppercase">{place.category}</span>
          <span
            className={`badge ${place.isOpenPlaceholder ? 'text-open-green' : 'text-closed-red'}`}
          >
            {place.isOpenPlaceholder ? 'Open' : 'Closed'}
          </span>
        </div>

        <h3 className="text-ink">{place.name}</h3>
        <p className="mt-2 line-clamp-2 text-sm text-muted">{place.description}</p>

        <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t-2 border-pixel/20 pt-3 text-xs">
          <span className="font-medium text-ink">{getPriceRange(place)}</span>
          <span className="text-muted">{place.zone}</span>
        </div>
      </RetroCard>
    </button>
  );
}
