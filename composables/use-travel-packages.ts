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
        const hasDiscount = Math.random() > 0.7
        const discountPercentage = hasDiscount ? 8 : 0
        const discount = hasDiscount ? Math.floor(totalPrice * (discountPercentage / 100)) : 0
        const finalPrice = totalPrice - discount
        const savingsAmount = (flight.originalPrice || flight.price) - flight.price + 
                              (hotel.originalPricePerNight * hotel.nights) - hotel.price + 
                              discount
        
        const tags: string[] = []
        if (hasDiscount) tags.push('Package deal')
        if (hotel.freeCancellation) tags.push('Free cancellation')
        if (hotel.breakfastIncluded) tags.push('Breakfast included')

        packages.push({
          id: `PKG-${flight.id}-${hotel.id}`,
          flight,
          hotel,
          totalPrice,
          discount,
          discountPercentage,
          finalPrice,
          savingsAmount: savingsAmount > 0 ? savingsAmount : undefined,
          tags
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

