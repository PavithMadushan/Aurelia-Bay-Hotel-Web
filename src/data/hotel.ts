export interface Hotel {
  name: string;
  tagline: string;
  description: string;
  location: {
    city: string;
    country: string;
    address: string;
  };
  contact: {
    email: string;
    phone: string;
  };
  socialLinks: {
    instagram: string;
    facebook: string;
  };
}

export const hotel: Hotel = {
  name: 'Aurelia Bay',
  tagline: 'A stay beyond expectations.',
  description:
    'Discover a peaceful coastal escape with exceptional hospitality.',
  location: {
    city: 'Negombo',
    country: 'Sri Lanka',
    address: 'Coastal Road, Negombo, Sri Lanka',
  },
  contact: {
    email: 'reservations@example.com',
    phone: '+94 31 000 0000',
  },
  socialLinks: {
    instagram: 'https://www.instagram.com/',
    facebook: 'https://www.facebook.com/',
  },
};
