export const buses = [
  {
    id: 1,
    operator: 'BlueLine Express',
    busType: 'AC Sleeper',
    departureTime: '21:00',
    arrivalTime: '05:00',
    duration: '8h',
    price: 45.5,
  },
  {
    id: 2,
    operator: 'GoRapid Transit',
    busType: 'AC Seater',
    departureTime: '22:30',
    arrivalTime: '06:30',
    duration: '8h',
    price: 35.0,
  },
  {
    id: 3,
    operator: 'City Hop',
    busType: 'Non-AC Seater',
    departureTime: '23:00',
    arrivalTime: '07:30',
    duration: '8h 30m',
    price: 25.0,
  },
];

export const cabs = [
  {
    id: 1,
    type: 'Shree Bhairav Travels Mini',
    description: 'Compact and efficient for solo trips.',
    eta: 5,
    price: 25.5,
    icon: 'Car',
    capacity: '1-3',
  },
  {
    id: 2,
    type: 'Shree Bhairav Travels Sedan',
    description: 'Comfortable ride for families.',
    eta: 7,
    price: 35.0,
    icon: 'CarFront',
    capacity: '1-4',
  },
  {
    id: 3,
    type: 'Shree Bhairav Travels XL',
    description: 'Spacious vehicle for group travel.',
    eta: 10,
    price: 48.0,
    icon: 'CarTaxiFront',
    capacity: '1-6',
  },
];

export const upcomingBookings = [
  {
    id: 'SBTB-1A2B3C',
    type: 'Bus',
    title: 'BlueLine Express to Boston',
    date: '2024-08-15',
    time: '21:00',
    details: 'Seat: 12A, AC Sleeper',
    from: 'New York',
    to: 'Boston',
  },
  {
    id: 'SBTC-4D5E6F',
    type: 'Cab',
    title: 'Shree Bhairav Travels Sedan to Airport',
    date: '2024-08-10',
    time: '14:30',
    details: 'Driver: John D.',
    from: '123 Main St',
    to: 'JFK Airport',
  },
];

export const pastBookings = [
  {
    id: 'SBTB-7G8H9I',
    type: 'Bus',
    title: 'City Hop to Washington',
    date: '2024-07-20',
    time: '10:00',
    details: 'Seat: 5B, Non-AC Seater',
    from: 'Philadelphia',
    to: 'Washington D.C.',
  },
  {
    id: 'SBTC-1J2K3L',
    type: 'Cab',
    title: 'Shree Bhairav Travels XL from Downtown',
    date: '2024-07-18',
    time: '19:00',
    details: 'Driver: Sarah W.',
    from: 'Downtown',
    to: 'Concert Hall',
  },
];

export const services = [
  {
    title: 'School Transport',
    description: 'Safe and reliable daily transport for students with real-time tracking for parents.',
    icon: 'School',
  },
  {
    title: 'Office Commute',
    description: 'Comfortable and punctual shuttle services for employees to ensure a stress-free commute.',
    icon: 'Briefcase',
  },
  {
    title: 'Corporate Events',
    description: 'Professional transport solutions for conferences, team outings, and corporate gatherings.',
    icon: 'Building2',
  },
  {
    title: 'Marriage & Events',
    description: 'Charter luxury buses for weddings and private events to transport your guests in style.',
    icon: 'Heart',
  }
];

export const testimonials = [
  {
    quote: "Shree Bhairav Travels has been a game-changer for our office commute. Punctual, clean, and professional. Highly recommended!",
    name: 'Rohan Sharma',
    location: 'Mumbai, MH',
    avatarId: 'testimonial-1',
    rating: 5,
  },
  {
    quote: "We hired their buses for our daughter's wedding. The service was impeccable and all our guests were impressed. Thank you!",
    name: 'Priya Patel',
    location: 'Ahmedabad, GJ',
    avatarId: 'testimonial-2',
    rating: 5,
  },
  {
    quote: "The best school bus service in town. My kids feel safe and I love the tracking feature. Great peace of mind for parents.",
    name: 'Anjali Singh',
    location: 'Delhi, DL',
    avatarId: 'testimonial-3',
    rating: 5,
  }
];
