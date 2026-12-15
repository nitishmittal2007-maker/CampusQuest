import { useEffect } from 'react';
import RetroButton from '../../components/RetroButton';
import type { Place } from '../../lib/mockPlaces';

interface PlaceDetailSheetProps {
  place: Place | null;
  onClose: () => void;
}

const DAY_LABELS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'] as const;

export default function PlaceDetailSheet({ place, onClose }: PlaceDetailSheetProps) {
  useEffect(() => {
    if (!place) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [place, onClose]);

  if (!place) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-labelledby="place-detail-title"
    >
      <button
        type="button"
        aria-label="Close place details"
        onClick={onClose}
        className="fixed inset-0 bg-black/50 backdrop-blur-[1px]"
      />

      <aside className="relative z-10 flex h-full w-full max-w-lg flex-col overflow-y-auto border-l-4 border-pixel bg-card p-5 shadow-xl sm:p-6">
        <div className="flex items-start justify-between gap-3 border-b-2 border-pixel/20 pb-4">
          <div className="min-w-0">
            <div className="mb-2 flex flex-wrap items-center gap-2">
              <span className="badge text-ink uppercase">{place.category}</span>
              <span
                className={`badge ${
                  place.isOpenPlaceholder ? 'text-open-green' : 'text-closed-red'
                }`}
              >
                {place.isOpenPlaceholder ? 'Open now' : 'Closed'}
              </span>
              {place.isLateNight && <span className="badge text-gold-xp">Late Night</span>}
            </div>
            <h2 id="place-detail-title" className="text-ink">
              {place.name}
            </h2>
          </div>

          <RetroButton onClick={onClose} aria-label="Close detail sheet">
            X
          </RetroButton>
        </div>

        <p className="mt-4 text-sm text-muted">{place.description}</p>

        <section className="mt-5">
          <h3 className="text-ink">Location</h3>
          <p className="mt-1 text-sm text-muted">{place.address}</p>
          <p className="mt-1 text-xs text-muted">
            Zone: {place.zone} · Avg Rs. {place.avgCostForTwo} for two
          </p>
        </section>

        <section className="mt-5">
          <h3 className="text-ink">Timings</h3>
          <ul className="mt-2 space-y-1 text-sm">
            {place.hours.map((hour) => (
              <li
                key={hour.dayOfWeek}
                className="flex items-center justify-between border-b border-pixel/10 py-1"
              >
                <span className="font-medium text-ink">{DAY_LABELS[hour.dayOfWeek]}</span>
                <span className="text-muted">
                  {hour.isClosed ? 'Closed' : `${hour.openTime} - ${hour.closeTime}`}
                </span>
              </li>
            ))}
          </ul>
        </section>

        <section className="mt-5">
          <h3 className="text-ink">Menu Highlights</h3>
          {place.items.length === 0 ? (
            <p className="mt-2 text-sm text-muted">No menu items listed yet.</p>
          ) : (
            <ul className="mt-2 divide-y divide-pixel/10">
              {place.items.map((item) => (
                <li key={item.id} className="flex items-center justify-between gap-2 py-2 text-sm">
                  <div className="min-w-0">
                    <span className="font-medium text-ink">{item.name}</span>
                    {item.isPopular && (
                      <span className="ml-2 text-xs text-gold-xp">★ Popular</span>
                    )}
                  </div>
                  <span className="shrink-0 font-medium text-ink">Rs. {item.priceInr}</span>
                </li>
              ))}
            </ul>
          )}
        </section>

        <section className="mt-5 border-2 border-dashed border-pixel/40 bg-surface p-4">
          <h3 className="text-ink">Campus Lore</h3>
          <p className="mt-1 text-sm text-muted">
            Know a secret menu hack or late-night story about this spot? Share it with Jhalwa
            explorers.
          </p>
          <div className="mt-3 flex flex-wrap gap-2">
            <RetroButton variant="primary">Add Lore</RetroButton>
            <RetroButton>Add Photo</RetroButton>
          </div>
        </section>

        <div className="mt-6 flex flex-wrap gap-2 border-t-2 border-pixel/20 pt-4">
          <RetroButton variant="success">Show on Map</RetroButton>
          <RetroButton variant="warning">Visit in Game</RetroButton>
        </div>
      </aside>
    </div>
  );
}
