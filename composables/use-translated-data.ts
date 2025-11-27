import type { Flight, Hotel } from '~/types/travel.types'
import { 
  translateDataField, 
  translateDataArray, 
  translateDuration, 
  translateBaggage,
  translateCityInText,
  translateRoomSize,
  translateCancellationPolicy
} from '~/utils/data-translations'

export function useTranslatedData() {
  const { locale } = useI18n()

  const translateFlight = (flight: Flight): Flight => {
    if (locale.value !== 'fa' && locale.value !== 'ar') return flight

    return {
      ...flight,
      airline: translateDataField(flight.airline, locale.value),
      departure: {
        ...flight.departure,
        city: translateCityInText(flight.departure.city, locale.value)
      },
      arrival: {
        ...flight.arrival,
        city: translateCityInText(flight.arrival.city, locale.value)
      },
      return: {
        ...flight.return,
        duration: translateDuration(flight.return.duration, locale.value)
      },
      duration: translateDuration(flight.duration, locale.value),
      baggage: {
        cabin: translateBaggage(flight.baggage.cabin, locale.value),
        checked: translateBaggage(flight.baggage.checked, locale.value)
      },
      amenities: translateDataArray(flight.amenities, locale.value),
      features: translateDataArray(flight.features, locale.value),
      tags: translateDataArray(flight.tags, locale.value)
    }
  }

  const translateHotel = (hotel: Hotel): Hotel => {
    if (locale.value !== 'fa' && locale.value !== 'ar') return hotel

    const numerals = locale.value === 'ar' ? '٠١٢٣٤٥٦٧٨٩' : '۰۱۲۳۴۵۶۷۸۹'
    const kmText = locale.value === 'ar' ? 'كم' : 'کیلومتر'

    return {
      ...hotel,
      name: translateCityInText(hotel.name, locale.value),
      ratingDescription: translateDataField(hotel.ratingDescription || '', locale.value),
      roomType: translateDataField(hotel.roomType, locale.value),
      bedType: hotel.bedType ? translateDataField(hotel.bedType, locale.value) : undefined,
      roomSize: translateRoomSize(hotel.roomSize, locale.value),
      features: translateDataArray(hotel.features, locale.value),
      amenities: translateDataArray(hotel.amenities, locale.value),
      popularAmenities: translateDataArray(hotel.popularAmenities, locale.value),
      cancellationPolicy: translateCancellationPolicy(hotel.cancellationPolicy, locale.value),
      location: {
        ...hotel.location,
        city: translateCityInText(hotel.location.city, locale.value),
        district: translateDataField(hotel.location.district, locale.value),
        distanceToCenter: hotel.location.distanceToCenter 
          ? hotel.location.distanceToCenter
              .replace('from city center', translateDataField('from city center', locale.value))
              .replace(/\d/g, (d) => numerals[parseInt(d)])
              .replace('km', kmText)
          : undefined
      }
    }
  }

  return {
    translateFlight,
    translateHotel
  }
}

