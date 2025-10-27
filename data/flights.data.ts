import type { Flight } from '~/types/travel.types'

export const flights: Flight[] = [
  {
    id: 'FL001',
    airline: 'Turkish Airlines',
    flightNumber: 'TK 330',
    departure: {
      city: 'Baghdad',
      airport: 'Baghdad International Airport',
      terminal: 'Terminal 1',
      time: '08:30',
      date: '2025-12-15'
    },
    arrival: {
      city: 'Istanbul',
      airport: 'Istanbul Airport',
      terminal: 'International',
      time: '11:45',
      date: '2025-12-15'
    },
    duration: '3h 15m',
    stops: 0,
    aircraft: 'Airbus A321',
    price: 450,
    originalPrice: 520,
    class: 'economy',
    availableSeats: 24,
    rating: 4.5,
    reviews: 1240,
    baggage: {
      cabin: '8 kg',
      checked: '23 kg (1 piece)'
    },
    amenities: ['WiFi', 'Power outlet', 'In-flight entertainment', 'USB charging'],
    features: ['In-flight meal included', 'Beverage service', 'Pillow & blanket'],
    tags: ['Popular'],
    refundable: false,
    changeable: true
  },
  {
    id: 'FL002',
    airline: 'Emirates',
    flightNumber: 'EK 941',
    departure: {
      city: 'Baghdad',
      airport: 'Baghdad International Airport',
      terminal: 'Terminal 1',
      time: '14:20',
      date: '2025-12-15'
    },
    arrival: {
      city: 'Istanbul',
      airport: 'Sabiha Gokcen Airport',
      terminal: 'International',
      time: '17:55',
      date: '2025-12-15'
    },
    duration: '3h 35m',
    stops: 0,
    aircraft: 'Boeing 777',
    price: 520,
    class: 'economy',
    availableSeats: 18,
    rating: 4.7,
    reviews: 2100,
    baggage: {
      cabin: '7 kg',
      checked: '30 kg (2 pieces)'
    },
    amenities: ['WiFi', 'Power outlet', 'Premium entertainment', 'USB & AC charging', 'Extra legroom seats available'],
    features: ['Premium meal service', 'Complimentary drinks', 'Amenity kit', 'Extra blankets'],
    tags: ['Best rated', 'Premium service'],
    refundable: true,
    changeable: true
  },
  {
    id: 'FL003',
    airline: 'Pegasus Airlines',
    flightNumber: 'PC 752',
    departure: {
      city: 'Baghdad',
      airport: 'Baghdad International Airport',
      terminal: 'Terminal 1',
      time: '10:15',
      date: '2025-12-15'
    },
    arrival: {
      city: 'Istanbul',
      airport: 'Sabiha Gokcen Airport',
      terminal: 'Domestic',
      time: '13:30',
      date: '2025-12-15'
    },
    duration: '3h 15m',
    stops: 0,
    aircraft: 'Airbus A320',
    price: 380,
    originalPrice: 450,
    class: 'economy',
    availableSeats: 32,
    rating: 4.2,
    reviews: 890,
    baggage: {
      cabin: '8 kg',
      checked: '20 kg (1 piece)'
    },
    amenities: ['Entertainment app', 'USB charging'],
    features: ['Buy on board meals', 'Snack service available'],
    tags: ['Cheapest', 'Budget-friendly'],
    refundable: false,
    changeable: false
  },
  {
    id: 'FL004',
    airline: 'Mahan Air',
    flightNumber: 'W5 145',
    departure: {
      city: 'Tehran',
      airport: 'Imam Khomeini International Airport',
      terminal: 'Terminal 1',
      time: '09:00',
      date: '2025-12-15'
    },
    arrival: {
      city: 'Istanbul',
      airport: 'Istanbul Airport',
      terminal: 'International',
      time: '11:30',
      date: '2025-12-15'
    },
    duration: '3h 30m',
    stops: 0,
    aircraft: 'Airbus A310',
    price: 420,
    class: 'economy',
    availableSeats: 28,
    rating: 4.3,
    reviews: 1050,
    baggage: {
      cabin: '5 kg',
      checked: '23 kg (1 piece)'
    },
    amenities: ['In-flight entertainment', 'USB charging'],
    features: ['Hot meal included', 'Beverage service', 'Reading materials'],
    tags: [],
    refundable: false,
    changeable: true
  },
  {
    id: 'FL005',
    airline: 'Turkish Airlines',
    flightNumber: 'TK 876',
    departure: {
      city: 'Tehran',
      airport: 'Imam Khomeini International Airport',
      terminal: 'Terminal 1',
      time: '12:45',
      date: '2025-12-15'
    },
    arrival: {
      city: 'Istanbul',
      airport: 'Istanbul Airport',
      terminal: 'International',
      time: '15:10',
      date: '2025-12-15'
    },
    duration: '3h 25m',
    stops: 0,
    aircraft: 'Airbus A321neo',
    price: 480,
    originalPrice: 540,
    class: 'economy',
    availableSeats: 22,
    rating: 4.6,
    reviews: 1580,
    baggage: {
      cabin: '8 kg',
      checked: '23 kg (1 piece)'
    },
    amenities: ['WiFi', 'Power outlet', 'In-flight entertainment', 'USB charging', 'Bluetooth audio'],
    features: ['Hot meal included', 'Beverage service', 'Comfort kit', 'Priority boarding available'],
    tags: ['Popular', 'Comfortable'],
    refundable: false,
    changeable: true
  },
  {
    id: 'FL006',
    airline: 'Iran Air',
    flightNumber: 'IR 878',
    departure: {
      city: 'Tehran',
      airport: 'Imam Khomeini International Airport',
      terminal: 'Terminal 2',
      time: '07:30',
      date: '2025-12-15'
    },
    arrival: {
      city: 'Istanbul',
      airport: 'Sabiha Gokcen Airport',
      terminal: 'International',
      time: '09:55',
      date: '2025-12-15'
    },
    duration: '3h 25m',
    stops: 0,
    aircraft: 'Airbus A330',
    price: 390,
    originalPrice: 460,
    class: 'economy',
    availableSeats: 35,
    rating: 4.1,
    reviews: 720,
    baggage: {
      cabin: '5 kg',
      checked: '23 kg (1 piece)'
    },
    amenities: ['In-flight entertainment', 'Power outlet'],
    features: ['Snack & beverage', 'Reading materials', 'Travel essentials'],
    tags: ['Cheapest', 'Early departure'],
    refundable: false,
    changeable: false
  }
]
