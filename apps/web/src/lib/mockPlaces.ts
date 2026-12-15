export interface PlaceHour {
  dayOfWeek: number; // 0 = Sunday .. 6 = Saturday
  openTime: string;
  closeTime: string;
  isClosed?: boolean;
  crossesMidnight?: boolean;
}

export interface PlaceItem {
  id: string;
  name: string;
  priceInr: number;
  category?: string;
  isVeg?: boolean;
  isPopular?: boolean;
  isAvailable?: boolean;
}

export interface Place {
  id: string;
  slug: string;
  name: string;
  description: string;
  category: 'food' | 'study' | 'essentials' | 'hangout' | 'campus';
  zone: string;
  latitude: number;
  longitude: number;
  address: string;
  avgCostForTwo: number;
  isLateNight: boolean;
  isOpenPlaceholder: boolean;
  hours: PlaceHour[];
  items: PlaceItem[];
}

export const MOCK_PLACES: Place[] = [
  {
    id: 'mock-bh1-canteen',
    slug: 'bh1-nescafe-night-canteen',
    name: 'BH-1 Nescafe & Night Canteen',
    description:
      'Go-to late-night hostel canteen for hot Maggi, cold coffee, and post-lab snacks.',
    category: 'food',
    zone: 'Boys Hostel Zone',
    latitude: 25.4312,
    longitude: 81.7689,
    address: 'Near Boys Hostel 1, IIIT Allahabad',
    avgCostForTwo: 140,
    isLateNight: true,
    isOpenPlaceholder: true,
    hours: [
      { dayOfWeek: 0, openTime: '18:00', closeTime: '03:30', crossesMidnight: true },
      { dayOfWeek: 1, openTime: '18:00', closeTime: '03:30', crossesMidnight: true },
      { dayOfWeek: 2, openTime: '18:00', closeTime: '03:30', crossesMidnight: true },
      { dayOfWeek: 3, openTime: '18:00', closeTime: '03:30', crossesMidnight: true },
      { dayOfWeek: 4, openTime: '18:00', closeTime: '03:30', crossesMidnight: true },
      { dayOfWeek: 5, openTime: '18:00', closeTime: '03:30', crossesMidnight: true },
      { dayOfWeek: 6, openTime: '18:00', closeTime: '03:30', crossesMidnight: true },
    ],
    items: [
      {
        id: 'seed-item-bh1-maggi',
        name: 'Cheese Masala Maggi',
        priceInr: 45,
        category: 'snacks',
        isVeg: true,
        isPopular: true,
      },
      {
        id: 'seed-item-bh1-coffee',
        name: 'Iced Cold Coffee',
        priceInr: 50,
        category: 'beverages',
        isVeg: true,
        isPopular: true,
      },
      {
        id: 'seed-item-bh1-bunmaska',
        name: 'Toasted Bun Maska',
        priceInr: 30,
        category: 'snacks',
        isVeg: true,
        isPopular: false,
      },
    ],
  },
  {
    id: 'mock-jhalwa-chai',
    slug: 'jhalwa-chauraha-chai-corner',
    name: 'Jhalwa Chauraha Chai & Samosa Corner',
    description:
      'Classic roadside tea stall outside the main gate for evening chai and hot samosas.',
    category: 'food',
    zone: 'Jhalwa',
    latitude: 25.4328,
    longitude: 81.7731,
    address: 'Jhalwa Chauraha, Prayagraj',
    avgCostForTwo: 60,
    isLateNight: false,
    isOpenPlaceholder: true,
    hours: [
      { dayOfWeek: 1, openTime: '06:30', closeTime: '22:00', crossesMidnight: false },
      { dayOfWeek: 2, openTime: '06:30', closeTime: '22:00', crossesMidnight: false },
      { dayOfWeek: 3, openTime: '06:30', closeTime: '22:00', crossesMidnight: false },
      { dayOfWeek: 4, openTime: '06:30', closeTime: '22:00', crossesMidnight: false },
      { dayOfWeek: 5, openTime: '06:30', closeTime: '22:00', crossesMidnight: false },
      { dayOfWeek: 6, openTime: '06:30', closeTime: '22:00', crossesMidnight: false },
    ],
    items: [
      {
        id: 'seed-item-jhalwa-chai',
        name: 'Adrak Cutting Chai',
        priceInr: 15,
        category: 'beverages',
        isVeg: true,
        isPopular: true,
      },
      {
        id: 'seed-item-jhalwa-samosa',
        name: 'Aloo Samosa (2 pcs)',
        priceInr: 24,
        category: 'snacks',
        isVeg: true,
        isPopular: true,
      },
    ],
  },
  {
    id: 'mock-gh-canteen',
    slug: 'gh-lawn-snack-counter',
    name: 'GH Lawn Snack Counter',
    description: 'Quick sandwiches, fruit shakes, and momos right beside the Girls Hostel.',
    category: 'food',
    zone: 'Girls Hostel Zone',
    latitude: 25.4285,
    longitude: 81.7718,
    address: 'Girls Hostel Lawn, IIIT Allahabad',
    avgCostForTwo: 120,
    isLateNight: false,
    isOpenPlaceholder: false,
    hours: [
      { dayOfWeek: 0, openTime: '10:00', closeTime: '23:00', crossesMidnight: false },
      { dayOfWeek: 1, openTime: '10:00', closeTime: '23:00', crossesMidnight: false },
      { dayOfWeek: 2, openTime: '10:00', closeTime: '23:00', crossesMidnight: false },
      { dayOfWeek: 3, openTime: '10:00', closeTime: '23:00', crossesMidnight: false },
      { dayOfWeek: 4, openTime: '10:00', closeTime: '23:00', crossesMidnight: false },
      { dayOfWeek: 5, openTime: '10:00', closeTime: '23:00', crossesMidnight: false },
      { dayOfWeek: 6, openTime: '10:00', closeTime: '23:00', crossesMidnight: false },
    ],
    items: [
      {
        id: 'seed-item-gh-momos',
        name: 'Veg Steamed Momos (8 pcs)',
        priceInr: 60,
        category: 'snacks',
        isVeg: true,
        isPopular: true,
      },
      {
        id: 'seed-item-gh-sandwich',
        name: 'Grilled Cheese Sandwich',
        priceInr: 55,
        category: 'snacks',
        isVeg: true,
        isPopular: false,
      },
    ],
  },
];
