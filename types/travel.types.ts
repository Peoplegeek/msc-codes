export interface Flight {
  id: string
  airline: string
  airlineLogo?: string
  flightNumber: string
  departure: {
    city: string
    airport: string
    terminal?: string
    time: string
    date: string
  }
  arrival: {
    city: string
    airport: string
    terminal?: string
    time: string
    date: string
  }
  return: {
    departureTime: string
    departureDate: string
    arrivalTime: string
    arrivalDate: string
    duration: string
  }
  duration: string
  stops: number
  aircraft: string
  price: number
  originalPrice?: number
  class: 'economy' | 'business' | 'first'
  availableSeats: number
  rating?: number
  reviews?: number
  baggage: {
    cabin: string
    checked: string
  }
  amenities?: string[]
  features?: string[]
  tags?: string[]
  refundable: boolean
  changeable: boolean
  freeCancellation: boolean
  image?: string
}

export interface Hotel {
  id: string
  name: string
  location: {
    city: string
    address: string
    district: string
    distanceToCenter?: string
  }
  rating?: number
  ratingDescription?: string
  reviews?: number
  stars: number
  price: number
  pricePerNight: number
  originalPricePerNight?: number
  nights: number
  taxesAndFees?: number
  roomType: string
  bedType?: string
  roomSize?: string
  maxGuests?: number
  features?: string[]
  amenities?: string[]
  popularAmenities?: string[]
  images?: string[]
  cancellationPolicy?: string
  freeCancellation: boolean
  cancellationDeadline?: string
  distanceFromAirport?: string
  paymentOptions?: string[]
  breakfastIncluded: boolean
  breakfastPrice?: number
  roomsLeft?: number
  sustainableBadge?: boolean
}

export interface TravelPackage {
  id: string
  flight: Flight
  hotel: Hotel
  totalPrice: number
  discount?: number
  discountPercentage?: number
  finalPrice: number
  savingsAmount?: number
  tags?: string[]
}
