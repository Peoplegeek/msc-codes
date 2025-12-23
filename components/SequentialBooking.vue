<template>
  <ClientOnly>
    <div class="sequential-booking">
      <div v-if="currentStep === 'flight'" class="step-container">
      <div class="info-banner">
        <p>{{ t('booking.selectFlight') }} (۱ {{ t('common.of') }} ۲)</p>
      </div>

      <div class="items-grid">
        <FlightCard
          v-for="flight in flights"
          :key="flight.id"
          :flight="flight"
          :info-level="infoLevel"
          :selected="selectedFlight?.id === flight.id"
          @select="selectFlightOption(flight)"
        />
      </div>

      <div v-if="selectedFlight" class="action-bar">
        <button class="next-button" @click="goToHotelSelection">
          {{ t('booking.selectHotel') }}
        </button>
      </div>
    </div>

    <div v-else class="step-container">
      <div class="info-banner">
        <p>{{ t('booking.selectHotel') }} (۲ {{ t('common.of') }} ۲)</p>
        <p class="selected-flight-info">
          {{ t('booking.selectFlight') }}: {{ selectedFlight?.airline }} {{ selectedFlight?.flightNumber }}
        </p>
      </div>

      <div class="items-grid">
        <HotelCard
          v-for="hotel in hotels"
          :key="hotel.id"
          :hotel="hotel"
          :info-level="infoLevel"
          :selected="selectedHotel?.id === hotel.id"
          @select="selectHotelOption(hotel)"
        />
      </div>

      <div class="action-bar">
        <button class="back-button" @click="goBackToFlights">
          {{ t('common.back') }}
        </button>
        <button 
          v-if="selectedHotel"
          class="confirm-button" 
          @click="confirmSelection"
        >
          {{ t('booking.confirmBooking') }}
        </button>
        </div>
      </div>
    </div>
  </ClientOnly>
</template>

<script setup lang="ts">
import type { Flight, Hotel } from '~/types/travel.types'

const router = useRouter()
const { isHighInfo, isSituation1 } = useExperimentCondition()
const { 
  session,
  selectFlight: saveFlightSelection,
  selectHotel: saveHotelSelection,
  endSituation,
  getSituationDuration
} = useExperimentSession()
const { getFlights, getHotels } = useTravelPackages()
const { t } = useI18n()
const { trackSelection, trackConfirmation, trackStepTransition, trackBackNavigation, trackSituationEnd } = usePupilTracking()

const infoLevel = computed(() => isHighInfo.value ? 'high' : 'low')
const flights = computed(() => 
  session.value ? getFlights(session.value.culture) : []
)
const hotels = computed(() => getHotels())

const currentStep = ref<'flight' | 'hotel'>('flight')
const selectedFlight = ref<Flight | null>(null)
const selectedHotel = ref<Hotel | null>(null)
const previousFlightId = ref<string | null>(null)
const previousHotelId = ref<string | null>(null)

const selectFlightOption = (flight: Flight) => {
  previousFlightId.value = selectedFlight.value?.id || null
  selectedFlight.value = flight

  trackSelection(
    'flight',
    flight.id,
    {
      airline: flight.airline,
      flight_number: flight.flightNumber,
      price: flight.price,
      departure_city: flight.departure.city,
      arrival_city: flight.arrival.city,
      departure_time: flight.departure.time,
      arrival_time: flight.arrival.time,
      duration: flight.duration,
      stops: flight.stops,
      rating: flight.rating || null,
      reviews: flight.reviews || null
    },
    previousFlightId.value || undefined
  )
}

const selectHotelOption = (hotel: Hotel) => {
  previousHotelId.value = selectedHotel.value?.id || null
  selectedHotel.value = hotel

  trackSelection(
    'hotel',
    hotel.id,
    {
      hotel_name: hotel.name,
      price: hotel.price,
      stars: hotel.stars,
      location: hotel.location.city,
      neighborhood: hotel.location.neighborhood,
      nights: hotel.nights,
      rating: hotel.rating || null,
      reviews: hotel.reviews || null
    },
    previousHotelId.value || undefined
  )
}

const goToHotelSelection = () => {
  if (selectedFlight.value) {
    saveFlightSelection(selectedFlight.value.id)
    trackStepTransition('flight_selection', 'hotel_selection')
    currentStep.value = 'hotel'
  }
}

const goBackToFlights = () => {
  trackBackNavigation('hotel_selection', 'flight_selection')
  currentStep.value = 'flight'
  selectedHotel.value = null
}

const confirmSelection = async () => {
  if (selectedFlight.value && selectedHotel.value) {
    const totalPrice = selectedFlight.value.price + selectedHotel.value.price
    const situationNum = isSituation1.value ? 1 : 2
    const situationDuration = getSituationDuration(situationNum)

    await trackConfirmation(
      'flight_then_hotel',
      totalPrice,
      {
        flight_id: selectedFlight.value.id,
        hotel_id: selectedHotel.value.id,
        flight_airline: selectedFlight.value.airline,
        hotel_name: selectedHotel.value.name,
        flight_price: selectedFlight.value.price,
        hotel_price: selectedHotel.value.price
      }
    )

    await trackSituationEnd(situationNum, situationDuration * 1000)

    saveHotelSelection(selectedHotel.value.id)
    endSituation()
    
    await nextTick()
    
    if (isSituation1.value) {
      await router.push('/thank-you-intermediate')
    } else {
      await router.push('/completion')
    }
  }
}
</script>

<style scoped>
.sequential-booking {
  padding-bottom: 5rem;
}

.step-container {
  animation: fadeIn 0.3s ease-in;
}

@keyframes fadeIn {
  from {
    opacity: 0;
    transform: translateY(10px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.info-banner {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  padding: 1rem;
  border-radius: 0.5rem;
  text-align: center;
  margin-bottom: 2rem;
  font-size: 1.125rem;
  font-weight: 600;
}

.selected-flight-info {
  font-size: 0.875rem;
  margin-top: 0.5rem;
  opacity: 0.9;
}

.items-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(350px, 1fr));
  gap: 1.5rem;
}

.action-bar {
  position: fixed;
  bottom: 0;
  left: 0;
  right: 0;
  background: white;
  border-top: 1px solid #e2e8f0;
  padding: 1rem 2rem;
  display: flex;
  justify-content: center;
  gap: 1rem;
  box-shadow: 0 -4px 6px rgba(0, 0, 0, 0.1);
}

.back-button,
.next-button,
.confirm-button {
  padding: 1rem 3rem;
  font-size: 1.125rem;
  font-weight: 600;
  border: none;
  border-radius: 0.5rem;
  cursor: pointer;
  transition: transform 0.2s, box-shadow 0.2s;
}

.back-button {
  background: #e2e8f0;
  color: #2d3748;
}

.back-button:hover {
  background: #cbd5e0;
}

.next-button,
.confirm-button {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
}

.next-button:hover,
.confirm-button:hover {
  transform: translateY(-2px);
  box-shadow: 0 10px 20px rgba(102, 126, 234, 0.4);
}

.next-button:active,
.confirm-button:active {
  transform: translateY(0);
}
</style>

