import type { Flight } from '~/types/travel.types'

export const flights: Flight[] = [
  {
    id: 'FL001',
    airline: 'Turkish Airlines',
    airlineLogo: 'https://static.sindibad.iq/upload/static/img/airlines/TK.png',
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
    return: {
      departureTime: '18:00',
      departureDate: '2025-12-18',
      arrivalTime: '21:15',
      arrivalDate: '2025-12-18',
      duration: '3h 15m'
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
    changeable: true,
    freeCancellation: true,
    image: 'https://images.unsplash.com/photo-1436491865332-7a61a109cc05?w=400&h=250&fit=crop'
  },
  {
    id: 'FL002',
    airline: 'Turkish Airlines',
    airlineLogo: 'https://static.sindibad.iq/upload/static/img/airlines/TK.png',
    flightNumber: 'TK 852',
    departure: {
      city: 'Baghdad',
      airport: 'Baghdad International Airport',
      terminal: 'Terminal 1',
      time: '14:20',
      date: '2025-12-15'
    },
    arrival: {
      city: 'Istanbul',
      airport: 'Istanbul Airport',
      terminal: 'International',
      time: '17:35',
      date: '2025-12-15'
    },
    return: {
      departureTime: '20:30',
      departureDate: '2025-12-18',
      arrivalTime: '23:45',
      arrivalDate: '2025-12-18',
      duration: '3h 15m'
    },
    duration: '3h 15m',
    stops: 0,
    aircraft: 'Airbus A321neo',
    price: 520,
    class: 'economy',
    availableSeats: 18,
    rating: 4.6,
    reviews: 1580,
    baggage: {
      cabin: '8 kg',
      checked: '23 kg (1 piece)'
    },
    amenities: ['WiFi', 'Power outlet', 'In-flight entertainment', 'USB charging'],
    features: ['In-flight meal included', 'Beverage service', 'Pillow & blanket', 'Priority boarding'],
    tags: ['Refundable'],
    refundable: true,
    changeable: true,
    freeCancellation: true,
    image: 'https://images.unsplash.com/photo-1464037866556-6812c9d1c72e?w=400&h=250&fit=crop'
  },
  {
    id: 'FL003',
    airline: 'Pegasus Airlines',
    airlineLogo: 'https://static.sindibad.iq/upload/static/img/airlines/PC.png',
    flightNumber: 'PC 752',
    departure: {
      city: 'Baghdad',
      airport: 'Baghdad International Airport',
      terminal: 'Terminal 1',
      time: '11:00',
      date: '2025-12-15'
    },
    arrival: {
      city: 'Istanbul',
      airport: 'Sabiha Gokcen Airport',
      terminal: 'International',
      time: '15:10',
      date: '2025-12-15'
    },
    return: {
      departureTime: '16:30',
      departureDate: '2025-12-18',
      arrivalTime: '20:40',
      arrivalDate: '2025-12-18',
      duration: '4h 10m'
    },
    duration: '4h 10m',
    stops: 1,
    aircraft: 'Airbus A320neo',
    price: 350,
    originalPrice: 420,
    class: 'economy',
    availableSeats: 32,
    rating: 4.2,
    reviews: 980,
    baggage: {
      cabin: '8 kg',
      checked: '20 kg (1 piece)'
    },
    amenities: ['WiFi', 'USB charging'],
    features: ['Beverage service', 'Snack included'],
    tags: ['Best Price'],
    refundable: false,
    changeable: true,
    freeCancellation: false,
    image: 'https://images.unsplash.com/photo-1569629743817-70d8db6c323b?w=400&h=250&fit=crop'
  },
  {
    id: 'FL004',
    airline: 'Pegasus Airlines',
    airlineLogo: 'https://static.sindibad.iq/upload/static/img/airlines/PC.png',
    flightNumber: 'PC 924',
    departure: {
      city: 'Baghdad',
      airport: 'Baghdad International Airport',
      terminal: 'Terminal 1',
      time: '22:15',
      date: '2025-12-15'
    },
    arrival: {
      city: 'Istanbul',
      airport: 'Sabiha Gokcen Airport',
      terminal: 'International',
      time: '01:30',
      date: '2025-12-16'
    },
    return: {
      departureTime: '06:45',
      departureDate: '2025-12-18',
      arrivalTime: '10:00',
      arrivalDate: '2025-12-18',
      duration: '3h 15m'
    },
    duration: '3h 15m',
    stops: 0,
    aircraft: 'Boeing 737-800',
    price: 380,
    class: 'economy',
    availableSeats: 28,
    rating: 4.1,
    reviews: 850,
    baggage: {
      cabin: '8 kg',
      checked: '20 kg (1 piece)'
    },
    amenities: ['USB charging'],
    features: ['Beverage service', 'Snack included'],
    tags: ['Late Night'],
    refundable: false,
    changeable: true,
    freeCancellation: true,
    image: 'https://images.unsplash.com/photo-1583889801714-c4a5726b3271?w=400&h=250&fit=crop'
  },
  {
    id: 'FL005',
    airline: 'Turkish Airlines',
    airlineLogo: 'https://static.sindibad.iq/upload/static/img/airlines/TK.png',
    flightNumber: 'TK 874',
    departure: {
      city: 'Tehran',
      airport: 'Imam Khomeini International Airport',
      terminal: 'Terminal 1',
      time: '09:15',
      date: '2025-12-15'
    },
    arrival: {
      city: 'Istanbul',
      airport: 'Istanbul Airport',
      terminal: 'International',
      time: '11:45',
      date: '2025-12-15'
    },
    return: {
      departureTime: '19:30',
      departureDate: '2025-12-18',
      arrivalTime: '22:00',
      arrivalDate: '2025-12-18',
      duration: '2h 30m'
    },
    duration: '2h 30m',
    stops: 0,
    aircraft: 'Airbus A321',
    price: 420,
    originalPrice: 480,
    class: 'economy',
    availableSeats: 22,
    rating: 4.5,
    reviews: 1140,
    baggage: {
      cabin: '8 kg',
      checked: '23 kg (1 piece)'
    },
    amenities: ['WiFi', 'Power outlet', 'In-flight entertainment', 'USB charging'],
    features: ['In-flight meal included', 'Beverage service', 'Pillow & blanket'],
    tags: ['Popular'],
    refundable: false,
    changeable: true,
    freeCancellation: true,
    image: 'https://images.unsplash.com/photo-1436491865332-7a61a109cc05?w=400&h=250&fit=crop'
  },
  {
    id: 'FL006',
    airline: 'Turkish Airlines',
    airlineLogo: 'https://static.sindibad.iq/upload/static/img/airlines/TK.png',
    flightNumber: 'TK 876',
    departure: {
      city: 'Tehran',
      airport: 'Imam Khomeini International Airport',
      terminal: 'Terminal 1',
      time: '15:00',
      date: '2025-12-15'
    },
    arrival: {
      city: 'Istanbul',
      airport: 'Istanbul Airport',
      terminal: 'International',
      time: '17:30',
      date: '2025-12-15'
    },
    return: {
      departureTime: '21:15',
      departureDate: '2025-12-18',
      arrivalTime: '23:45',
      arrivalDate: '2025-12-18',
      duration: '2h 30m'
    },
    duration: '2h 30m',
    stops: 0,
    aircraft: 'Airbus A321neo',
    price: 490,
    class: 'economy',
    availableSeats: 16,
    rating: 4.6,
    reviews: 1480,
    baggage: {
      cabin: '8 kg',
      checked: '23 kg (1 piece)'
    },
    amenities: ['WiFi', 'Power outlet', 'In-flight entertainment', 'USB charging'],
    features: ['In-flight meal included', 'Beverage service', 'Pillow & blanket', 'Priority boarding'],
    tags: ['Refundable'],
    refundable: true,
    changeable: true,
    freeCancellation: true,
    image: 'https://images.unsplash.com/photo-1464037866556-6812c9d1c72e?w=400&h=250&fit=crop'
  },
  {
    id: 'FL007',
    airline: 'Pegasus Airlines',
    airlineLogo: 'https://static.sindibad.iq/upload/static/img/airlines/PC.png',
    flightNumber: 'PC 3104',
    departure: {
      city: 'Tehran',
      airport: 'Imam Khomeini International Airport',
      terminal: 'Terminal 2',
      time: '11:45',
      date: '2025-12-15'
    },
    arrival: {
      city: 'Istanbul',
      airport: 'Sabiha Gokcen Airport',
      terminal: 'International',
      time: '14:45',
      date: '2025-12-15'
    },
    return: {
      departureTime: '17:00',
      departureDate: '2025-12-18',
      arrivalTime: '20:00',
      arrivalDate: '2025-12-18',
      duration: '3h 0m'
    },
    duration: '3h 0m',
    stops: 1,
    aircraft: 'Airbus A320neo',
    price: 320,
    originalPrice: 390,
    class: 'economy',
    availableSeats: 30,
    rating: 4.2,
    reviews: 920,
    baggage: {
      cabin: '8 kg',
      checked: '20 kg (1 piece)'
    },
    amenities: ['WiFi', 'USB charging'],
    features: ['Beverage service', 'Snack included'],
    tags: ['Best Price'],
    refundable: false,
    changeable: true,
    freeCancellation: false,
    image: 'https://images.unsplash.com/photo-1569629743817-70d8db6c323b?w=400&h=250&fit=crop'
  },
  {
    id: 'FL008',
    airline: 'Pegasus Airlines',
    airlineLogo: 'https://static.sindibad.iq/upload/static/img/airlines/PC.png',
    flightNumber: 'PC 3106',
    departure: {
      city: 'Tehran',
      airport: 'Imam Khomeini International Airport',
      terminal: 'Terminal 2',
      time: '23:00',
      date: '2025-12-15'
    },
    arrival: {
      city: 'Istanbul',
      airport: 'Sabiha Gokcen Airport',
      terminal: 'International',
      time: '01:30',
      date: '2025-12-16'
    },
    return: {
      departureTime: '07:30',
      departureDate: '2025-12-18',
      arrivalTime: '10:00',
      arrivalDate: '2025-12-18',
      duration: '2h 30m'
    },
    duration: '2h 30m',
    stops: 0,
    aircraft: 'Boeing 737-800',
    price: 350,
    class: 'economy',
    availableSeats: 26,
    rating: 4.1,
    reviews: 810,
    baggage: {
      cabin: '8 kg',
      checked: '20 kg (1 piece)'
    },
    amenities: ['USB charging'],
    features: ['Beverage service', 'Snack included'],
    tags: ['Late Night'],
    refundable: false,
    changeable: true,
    freeCancellation: true,
    image: 'https://images.unsplash.com/photo-1540962351504-03099e0a754b?w=400&h=250&fit=crop'
  }
]
