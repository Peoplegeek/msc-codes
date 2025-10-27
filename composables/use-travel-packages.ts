import type { Flight, Hotel, TravelPackage } from '~/types/travel.types'
import { flights } from '~/data/flights.data'
import { hotels } from '~/data/hotels.data'

export const useTravelPackages = () => {
  const generatePackages = (culture: 'iranian' | 'iraqi'): TravelPackage[] => {
    const culturalFlights = culture === 'iranian' 
      ? flights.filter(f => f.departure.city === 'Tehran')
      : flights.filter(f => f.departure.city === 'Baghdad')

    const packages: TravelPackage[] = []

    culturalFlights.forEach(flight => {
      hotels.forEach(hotel => {
        const totalPrice = flight.price + hotel.price
        const discount = Math.random() > 0.7 ? Math.floor(totalPrice * 0.1) : 0
        const finalPrice = totalPrice - discount

        packages.push({
          id: `PKG-${flight.id}-${hotel.id}`,
          flight,
          hotel,
          totalPrice,
          discount,
          finalPrice
        })
      })
    })

    return packages
  }

  const getFlights = (culture: 'iranian' | 'iraqi'): Flight[] => {
    return culture === 'iranian'
      ? flights.filter(f => f.departure.city === 'Tehran')
      : flights.filter(f => f.departure.city === 'Baghdad')
  }

  const getHotels = (): Hotel[] => {
    return hotels
  }

  const getPackageById = (packageId: string, culture: 'iranian' | 'iraqi'): TravelPackage | undefined => {
    const packages = generatePackages(culture)
    return packages.find(p => p.id === packageId)
  }

  const getFlightById = (flightId: string): Flight | undefined => {
    return flights.find(f => f.id === flightId)
  }

  const getHotelById = (hotelId: string): Hotel | undefined => {
    return hotels.find(h => h.id === hotelId)
  }

  return {
    generatePackages,
    getFlights,
    getHotels,
    getPackageById,
    getFlightById,
    getHotelById
  }
}

