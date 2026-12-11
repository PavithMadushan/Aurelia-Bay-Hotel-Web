export interface Room {
  id: string;
  slug: string;
  name: string;
  description: string;
  pricePerNight: number;
  capacity: number;
  size: number;
  featured: boolean;
  amenities: string[];
  images: {
    src: string;
    alt: string;
  }[];
}

export const rooms: Room[] = [
  {
    id: 'room-001',
    slug: 'ocean-deluxe',
    name: 'Ocean Deluxe Room',
    description:
      'A spacious retreat with elegant interiors and ocean views.',
    pricePerNight: 25000,
    capacity: 2,
    size: 42,
    featured: true,
    amenities: [
      'King Size Bed',
      'Ocean View',
      'Air Conditioning',
      'Private Balcony',
      'Wi-Fi',
    ],
    images: [
      {
        src: '/images/rooms/ocean-deluxe-1.webp',
        alt: 'Ocean Deluxe bedroom with king-size bed',
      },
    ],
  },
];
