import type { Flight } from '~/types/travel.types'

export const flights: Flight[] = [
  {
    id: 'FL001',
    airline: 'Turkish Airlines',
    flightNumber: 'TK 330',
    departure: {
      city: 'Baghdad',
      airport: 'Baghdad International Airport (BGW)',
      time: '08:30',
      date: '2025-12-15'
    },
    arrival: {
      city: 'Istanbul',
      airport: 'Istanbul Airport (IST)',
      time: '11:45',
      date: '2025-12-15'
    },
    duration: '3h 15m',
    price: 450,
    class: 'economy',
    availableSeats: 24,
    rating: 4.5,
    reviews: 1240,
    features: ['Free baggage 23kg', 'In-flight meal', 'Entertainment system', 'WiFi available'],
    image: '/images/turkish-airlines.jpg'
  },
  {
    id: 'FL002',
    airline: 'Emirates',
    flightNumber: 'EK 941',
    departure: {
      city: 'Baghdad',
      airport: 'Baghdad International Airport (BGW)',
      time: '14:20',
      date: '2025-12-15'
    },
    arrival: {
      city: 'Istanbul',
      airport: 'Sabiha Gokcen Airport (SAW)',
      time: '17:55',
      date: '2025-12-15'
    },
    duration: '3h 35m',
    price: 520,
    class: 'economy',
    availableSeats: 18,
    rating: 4.7,
    reviews: 2100,
    features: ['Free baggage 30kg', 'Premium meal service', 'Entertainment system', 'WiFi available', 'Extra legroom'],
    image: '/images/emirates.jpg'
  },
  {
    id: 'FL003',
    airline: 'Pegasus Airlines',
    flightNumber: 'PC 752',
    departure: {
      city: 'Baghdad',
      airport: 'Baghdad International Airport (BGW)',
      time: '10:15',
      date: '2025-12-15'
    },
    arrival: {
      city: 'Istanbul',
      airport: 'Sabiha Gokcen Airport (SAW)',
      time: '13:30',
      date: '2025-12-15'
    },
    duration: '3h 15m',
    price: 380,
    class: 'economy',
    availableSeats: 32,
    rating: 4.2,
    reviews: 890,
    features: ['Baggage 20kg', 'Snack service', 'Entertainment app'],
    image: '/images/pegasus.jpg'
  },
  {
    id: 'FL004',
    airline: 'Mahan Air',
    flightNumber: 'W5 145',
    departure: {
      city: 'Tehran',
      airport: 'Imam Khomeini Airport (IKA)',
      time: '09:00',
      date: '2025-12-15'
    },
    arrival: {
      city: 'Istanbul',
      airport: 'Istanbul Airport (IST)',
      time: '11:30',
      date: '2025-12-15'
    },
    duration: '3h 30m',
    price: 420,
    class: 'economy',
    availableSeats: 28,
    rating: 4.3,
    reviews: 1050,
    features: ['Free baggage 23kg', 'In-flight meal', 'Entertainment system'],
    image: '/images/mahan.jpg'
  },
  {
    id: 'FL005',
    airline: 'Turkish Airlines',
    flightNumber: 'TK 876',
    departure: {
      city: 'Tehran',
      airport: 'Imam Khomeini Airport (IKA)',
      time: '12:45',
      date: '2025-12-15'
    },
    arrival: {
      city: 'Istanbul',
      airport: 'Istanbul Airport (IST)',
      time: '15:10',
      date: '2025-12-15'
    },
    duration: '3h 25m',
    price: 480,
    class: 'economy',
    availableSeats: 22,
    rating: 4.6,
    reviews: 1580,
    features: ['Free baggage 23kg', 'In-flight meal', 'Entertainment system', 'WiFi available'],
    image: '/images/turkish-airlines.jpg'
  },
  {
    id: 'FL006',
    airline: 'Iran Air',
    flightNumber: 'IR 878',
    departure: {
      city: 'Tehran',
      airport: 'Imam Khomeini Airport (IKA)',
      time: '07:30',
      date: '2025-12-15'
    },
    arrival: {
      city: 'Istanbul',
      airport: 'Sabiha Gokcen Airport (SAW)',
      time: '09:55',
      date: '2025-12-15'
    },
    duration: '3h 25m',
    price: 390,
    class: 'economy',
    availableSeats: 35,
    rating: 4.1,
    reviews: 720,
    features: ['Free baggage 23kg', 'In-flight snack', 'Entertainment system'],
    image: '/images/iranair.jpg'
  }
]

