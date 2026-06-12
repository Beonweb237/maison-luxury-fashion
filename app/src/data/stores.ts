export interface Store {
  id: string;
  name: string;
  address: string;
  city: string;
  hours: string;
  phone: string;
  services: string[];
  coordinates: { lat: number; lng: number };
}

export const stores: Store[] = [
  {
    id: '1',
    name: 'MAISON Milano',
    address: 'Via Montenapoleone, 8',
    city: '20121 Milano, Italy',
    hours: 'Mon–Sat: 10:00–19:30, Sun: 12:00–18:00',
    phone: '+39 02 7600 1234',
    services: ['Private Shopping', 'Alterations', 'Gift Wrapping', 'Personal Styling'],
    coordinates: { lat: 45.4668, lng: 9.2015 },
  },
  {
    id: '2',
    name: 'MAISON Paris',
    address: '24 Rue du Faubourg Saint-Honore',
    city: '75008 Paris, France',
    hours: 'Mon–Sat: 10:00–19:00, Sun: Closed',
    phone: '+33 1 42 65 0000',
    services: ['Private Shopping', 'Alterations', 'Gift Wrapping', 'Personal Styling'],
    coordinates: { lat: 48.8698, lng: 2.318 },
  },
  {
    id: '3',
    name: 'MAISON London',
    address: '135 Sloane Street',
    city: 'London SW1X 9AX, UK',
    hours: 'Mon–Sat: 10:00–18:30, Sun: 12:00–17:00',
    phone: '+44 20 7235 6789',
    services: ['Private Shopping', 'Alterations', 'Personal Styling'],
    coordinates: { lat: 51.4994, lng: -0.1586 },
  },
  {
    id: '4',
    name: 'MAISON New York',
    address: '867 Madison Avenue',
    city: 'New York, NY 10021, USA',
    hours: 'Mon–Sat: 10:00–18:00, Sun: 12:00–17:00',
    phone: '+1 212 555 0123',
    services: ['Private Shopping', 'Alterations', 'Gift Wrapping', 'Personal Styling', 'Events'],
    coordinates: { lat: 40.7736, lng: -73.9668 },
  },
  {
    id: '5',
    name: 'MAISON Tokyo',
    address: '5-4-9 Ginza, Chuo-ku',
    city: 'Tokyo 104-0061, Japan',
    hours: 'Mon–Sun: 11:00–20:00',
    phone: '+81 3 3535 4567',
    services: ['Private Shopping', 'Gift Wrapping', 'Personal Styling'],
    coordinates: { lat: 35.6711, lng: 139.767 },
  },
];
