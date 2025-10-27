export interface Flight {
  id: string
  airline: string
  flightNumber: string
  departure: {
    city: string
    airport: string
    time: string
    date: string
  }
  arrival: {
    city: string
    airport: string
    time: string
    date: string
  }
  duration: string
  price: number
  class: 'economy' | 'business' | 'first'
  availableSeats: number
  rating?: number
  reviews?: number
  features?: string[]
  image?: string
}

export interface Hotel {
  id: string
  name: string
  location: {
    city: string
    address: string
    district: string
  }
  rating?: number
  reviews?: number
  stars: number
  price: number
  pricePerNight: number
  nights: number
  roomType: string
  features?: string[]
  amenities?: string[]
  images?: string[]
  cancellationPolicy?: string
  distanceFromAirport?: string
}

export interface TravelPackage {
  id: string
  flight: Flight
  hotel: Hotel
  totalPrice: number
  discount?: number
  finalPrice: number
}

