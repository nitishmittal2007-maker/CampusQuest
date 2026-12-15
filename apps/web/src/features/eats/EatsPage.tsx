import { useState } from 'react';
import maggi from '../../../../../assets/sprites/maggi-bowl.png';
import CampusBanner from '../../components/CampusBanner';
import { MOCK_PLACES, type Place } from '../../lib/mockPlaces';
import PlaceCard from './PlaceCard';
import PlaceDetailSheet from './PlaceDetailSheet';

export default function EatsPage() {
  const [selectedPlace, setSelectedPlace] = useState<Place | null>(null);

  return (
    <section>
      <CampusBanner icon={maggi} title="Campus & Jhalwa Eats">
        Grab a quick samosa between lectures or meet friends for chai after class.
      </CampusBanner>

      <div className="grid gap-5 sm:grid-cols-2">
        {MOCK_PLACES.map((place) => (
          <PlaceCard key={place.id} place={place} onSelect={setSelectedPlace} />
        ))}
      </div>

      <PlaceDetailSheet place={selectedPlace} onClose={() => setSelectedPlace(null)} />
    </section>
  );
}
