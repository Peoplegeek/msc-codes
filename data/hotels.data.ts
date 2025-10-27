import type { Hotel } from '~/types/travel.types'

export const hotels: Hotel[] = [
  {
    id: 'HT001',
    name: 'Grand Horizon Hotel Istanbul',
    location: {
      city: 'Istanbul',
      address: 'Sultanahmet Square, Fatih',
      district: 'Old City'
    },
    rating: 4.5,
    reviews: 2340,
    stars: 4,
    pricePerNight: 85,
    nights: 3,
    price: 255,
    roomType: 'Standard Double Room',
    features: ['Free WiFi', 'Breakfast included', 'City view', 'Air conditioning', 'Minibar'],
    amenities: ['24/7 Reception', 'Restaurant', 'Bar', 'Fitness center', 'Concierge service', 'Luggage storage'],
    images: ['/images/hotel-1-1.jpg', '/images/hotel-1-2.jpg', '/images/hotel-1-3.jpg'],
    cancellationPolicy: 'Free cancellation until 48 hours before check-in',
    distanceFromAirport: '45 km from Istanbul Airport'
  },
  {
    id: 'HT002',
    name: 'Bosphorus View Suites',
    location: {
      city: 'Istanbul',
      address: 'Besiktas Waterfront',
      district: 'Besiktas'
    },
    rating: 4.8,
    reviews: 1890,
    stars: 5,
    pricePerNight: 145,
    nights: 3,
    price: 435,
    roomType: 'Deluxe Suite with Bosphorus View',
    features: ['Free WiFi', 'Breakfast included', 'Bosphorus view', 'Air conditioning', 'Minibar', 'Balcony', 'Premium bedding'],
    amenities: ['24/7 Reception', 'Restaurant', 'Rooftop bar', 'Spa & Wellness', 'Indoor pool', 'Fitness center', 'Concierge service', 'Airport shuttle', 'Room service'],
    images: ['/images/hotel-2-1.jpg', '/images/hotel-2-2.jpg', '/images/hotel-2-3.jpg'],
    cancellationPolicy: 'Free cancellation until 72 hours before check-in',
    distanceFromAirport: '35 km from Istanbul Airport'
  },
  {
    id: 'HT003',
    name: 'Istanbul Central Inn',
    location: {
      city: 'Istanbul',
      address: 'Taksim Square Area',
      district: 'Beyoglu'
    },
    rating: 4.2,
    reviews: 1450,
    stars: 3,
    pricePerNight: 65,
    nights: 3,
    price: 195,
    roomType: 'Standard Twin Room',
    features: ['Free WiFi', 'Breakfast included', 'Air conditioning', 'TV'],
    amenities: ['24/7 Reception', 'Cafe', 'Luggage storage', 'Tour desk'],
    images: ['/images/hotel-3-1.jpg', '/images/hotel-3-2.jpg'],
    cancellationPolicy: 'Free cancellation until 24 hours before check-in',
    distanceFromAirport: '40 km from Istanbul Airport'
  },
  {
    id: 'HT004',
    name: 'Ottoman Palace Hotel',
    location: {
      city: 'Istanbul',
      address: 'Sirkeci District',
      district: 'Eminonu'
    },
    rating: 4.6,
    reviews: 2680,
    stars: 4,
    pricePerNight: 95,
    nights: 3,
    price: 285,
    roomType: 'Superior Double Room',
    features: ['Free WiFi', 'Breakfast included', 'Historical architecture', 'Air conditioning', 'Minibar', 'Safe'],
    amenities: ['24/7 Reception', 'Turkish restaurant', 'Terrace cafe', 'Hamam', 'Fitness center', 'Concierge service', 'Luggage storage', 'Airport transfer'],
    images: ['/images/hotel-4-1.jpg', '/images/hotel-4-2.jpg', '/images/hotel-4-3.jpg'],
    cancellationPolicy: 'Free cancellation until 48 hours before check-in',
    distanceFromAirport: '42 km from Istanbul Airport'
  },
  {
    id: 'HT005',
    name: 'Modern City Hotel Istanbul',
    location: {
      city: 'Istanbul',
      address: 'Sisli Business District',
      district: 'Sisli'
    },
    rating: 4.4,
    reviews: 1720,
    stars: 4,
    pricePerNight: 78,
    nights: 3,
    price: 234,
    roomType: 'Business Double Room',
    features: ['Free WiFi', 'Breakfast included', 'Work desk', 'Air conditioning', 'Minibar', 'Coffee machine'],
    amenities: ['24/7 Reception', 'Restaurant', 'Business center', 'Meeting rooms', 'Fitness center', 'Parking', 'Luggage storage'],
    images: ['/images/hotel-5-1.jpg', '/images/hotel-5-2.jpg'],
    cancellationPolicy: 'Free cancellation until 48 hours before check-in',
    distanceFromAirport: '25 km from Istanbul Airport'
  },
  {
    id: 'HT006',
    name: 'Golden Horn Boutique Hotel',
    location: {
      city: 'Istanbul',
      address: 'Fener District',
      district: 'Fatih'
    },
    rating: 4.7,
    reviews: 980,
    stars: 4,
    pricePerNight: 110,
    nights: 3,
    price: 330,
    roomType: 'Boutique Suite',
    features: ['Free WiFi', 'Breakfast included', 'Golden Horn view', 'Air conditioning', 'Minibar', 'Premium toiletries', 'Seating area'],
    amenities: ['24/7 Reception', 'Rooftop restaurant', 'Bar', 'Library lounge', 'Concierge service', 'Luggage storage', 'Airport shuttle'],
    images: ['/images/hotel-6-1.jpg', '/images/hotel-6-2.jpg', '/images/hotel-6-3.jpg'],
    cancellationPolicy: 'Free cancellation until 72 hours before check-in',
    distanceFromAirport: '38 km from Istanbul Airport'
  }
]

