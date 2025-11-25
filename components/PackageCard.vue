<template>
  <div 
    class="package-card" 
    :class="{ selected }"
    @click="$emit('select')"
  >
    <!-- Hotel Images Row (changed from flight images) -->
    <div class="images-row">
      <div v-for="(image, index) in displayImages" :key="index" class="image-container">
        <img :src="image" :alt="hotel.name" />
      </div>
    </div>

    <!-- Free Cancellation Badge -->
    <!-- <div v-if="flight.freeCancellation" class="cancellation-badge">
      {{ t('flight.freeCancellation') }}
    </div> -->

    <!-- Total Price Section -->
    <div class="package-header">
      <div class="package-title">
        <div class="title-row">
          <h3>{{ t('package.completePackage') }}</h3>
          <div v-if="totalRating" class="total-rating">
            <span class="rating-star">⭐</span>
            <span class="rating-value">{{ totalRating.toFixed(1) }}/{{ totalRatingScale }}</span>
          </div>
          <!-- Info Button -->
          <button :title="t('common.moreInfo')" class="info-button" @click.stop="showModal = true">
            <span class="info-icon">ℹ</span>
          </button>
        </div>
        <p class="package-description">{{ t('package.flightAndHotel') }} - {{ travelPackage.hotel.nights }} {{ t('common.nights') }}</p>
      </div>
      <div class="package-pricing">
        <div class="final-price">${{ travelPackage.finalPrice }}</div>
        <div class="price-label">{{ t('package.totalPrice') }}</div>
      </div>
    </div>

    <!-- Flight Section -->
    <div class="package-section flight-section">
      <h4 v-if="infoLevel === 'high'">✈️ {{ t('common.flight') }}</h4>
      <div class="section-content">
        <div class="main-row">
          <div class="flight-info">
            <div class="airline-name-row">
              <!-- Airline Logo -->
              <div v-if="flight.airlineLogo" class="airline-logo-inline">
                <img :src="flight.airlineLogo" :alt="flight.airline" />
              </div>
              <strong>{{ flight.airline }}</strong>
            </div>
            <span v-if="infoLevel === 'high'" class="flight-number">{{ flight.flightNumber }}</span>
            <span v-if="infoLevel === 'high' && flight.aircraft" class="aircraft-info">{{ flight.aircraft }}</span>
          </div>
          <div v-if="infoLevel === 'high'" class="section-price">${{ flight.price }}</div>
        </div>

        <!-- Outbound Flight -->
        <div class="flight-segment outbound">
          <div class="segment-header">
            <span class="segment-label">{{ t('flight.outbound') }}</span>
            <span class="segment-day">{{ t('days.tuesday') }}</span>
          </div>
          <div class="route-summary">
            <div class="route-point">
              <span class="time">{{ flight.departure.time }}</span>
              <span class="city">{{ flight.departure.city }}</span>
            </div>
            <div class="route-middle">
              <span class="duration">{{ flight.duration }}</span>
              <div class="route-line"></div>
              <span class="stops">{{ stopsText }}</span>
            </div>
            <div class="route-point">
              <span class="time">{{ flight.arrival.time }}</span>
              <span class="city">{{ flight.arrival.city }}</span>
            </div>
          </div>
        </div>

        <!-- Return Flight -->
        <div class="flight-segment return">
          <div class="segment-header">
            <span class="segment-label">{{ t('flight.return') }}</span>
            <span class="segment-day">{{ t('days.saturday') }}</span>
          </div>
          <div class="route-summary row-reverse">
            <div class="route-point">
              <span class="time">{{ flight.return.departureTime }}</span>
              <span class="city">{{ flight.arrival.city }}</span>
            </div>
            <div class="route-middle">
              <span class="duration">{{ flight.return.duration }}</span>
              <div class="route-line"></div>
              <span class="stops">{{ stopsText }}</span>
            </div>
            <div class="route-point">
              <span class="time">{{ flight.return.arrivalTime }}</span>
              <span class="city">{{ flight.departure.city }}</span>
            </div>
          </div>
        </div>

        <template v-if="infoLevel === 'high'">
          <div class="details-row">
            <span v-if="flight.rating">⭐ {{ flight.rating }}/5 ({{ formatNumber(flight.reviews) }})</span>
            <span>🧳 {{ flight.baggage.checked }}</span>
            <span v-if="flight.refundable" class="highlight">{{ t('flight.refundable') }}</span>
          </div>
        </template>
      </div>
    </div>

    <!-- Hotel Section -->
    <div class="package-section hotel-section">
      <h4 v-if="infoLevel === 'high'">🏨 {{ t('common.hotel') }}</h4>
      <div class="section-content">
        <div class="main-row">
          <div class="hotel-info">
            <strong>{{ hotel.name }}</strong>
            <span class="hotel-location">{{ '⭐'.repeat(hotel.stars) }} • {{ hotel.location.district }}</span>
          </div>
          <div v-if="infoLevel === 'high'" class="section-price">
            <div>${{ hotel.price }}</div>
          </div>
        </div>

        <div class="hotel-info-row">
          <span>{{ hotel.roomType }}</span>
          <span v-if="infoLevel === 'high'">${{ hotel.pricePerNight }}/{{ t('common.perNight') }}</span>
        </div>

        <template v-if="infoLevel === 'high'">
          <div class="details-row">
            <span v-if="hotel.rating">⭐ {{ hotel.rating }}/10</span>
            <span v-if="hotel.reviews">{{ formatNumber(hotel.reviews) }} {{ t('common.reviews') }}</span>
            <span v-if="hotel.freeCancellation" class="highlight">{{ t('hotel.freeCancellation') }}</span>
            <span v-if="hotel.breakfastIncluded" class="highlight">✓ {{ t('hotel.breakfast') }}</span>
          </div>
        </template>
      </div>
    </div>

    <!-- Cancellation Policy (Low Information) -->
    <div v-if="infoLevel === 'low'" class="details-row" style="padding: 0 1.5rem 1rem;">
      <span v-if="packageRefundable" class="highlight">{{ t('hotel.freeCancellation') }}</span>
    </div>

    <!-- Info Modal for Low Information -->
    <InfoModal :show="showModal" @close="showModal = false">
      <div class="modal-header">
        <h3>{{ t('package.completePackage') }}</h3>
        <p class="modal-subtitle">{{ t('package.flightAndHotel') }}</p>
      </div>

      <!-- Flight Details -->
      <div class="modal-section">
        <h4>✈️ {{ t('common.flight') }} - {{ flight.airline }}</h4>
        <div class="modal-details">
          <p><strong>{{ t('flight.flightNumber') }}:</strong> {{ flight.flightNumber }}</p>
          <p><strong>{{ t('flight.rating') }}:</strong> ⭐ {{ flight.rating }}/5 ({{ formatNumber(flight.reviews) }} {{ t('common.reviews') }})</p>
          <p><strong>{{ t('flight.baggage') }}:</strong> 🎒 {{ flight.baggage.cabin }} • 🧳 {{ flight.baggage.checked }}</p>
          <p v-if="flight.aircraft"><strong>Aircraft:</strong> {{ flight.aircraft }}</p>
          <p><strong>{{ t('flight.refundable') }}:</strong> {{ flight.refundable ? '✓' : '✗' }}</p>
        </div>
        
        <div v-if="flight.amenities && flight.amenities.length > 0" class="modal-amenities">
          <strong>{{ t('flight.amenities') }}:</strong>
          <div class="amenity-list">
            <span v-for="amenity in flight.amenities" :key="amenity" class="amenity-item">✓ {{ amenity }}</span>
          </div>
        </div>
      </div>

      <!-- Hotel Details -->
      <div class="modal-section">
        <h4>🏨 {{ t('common.hotel') }} - {{ hotel.name }}</h4>
        <div class="modal-details">
          <p><strong>{{ t('hotel.rating') }}:</strong> ⭐ {{ hotel.rating }}/10 ({{ formatNumber(hotel.reviews) }} {{ t('common.reviews') }})</p>
          <p><strong>{{ t('hotel.roomType') }}:</strong> {{ hotel.roomType }}</p>
          <p><strong>{{ t('hotel.bedType') }}:</strong> {{ hotel.bedType }}</p>
          <p><strong>{{ t('hotel.roomSize') }}:</strong> {{ hotel.roomSize }}</p>
          <p><strong>{{ t('hotel.breakfast') }}:</strong> {{ hotel.breakfastIncluded ? '✓ ' + t('hotel.breakfastIncluded') : '✗' }}</p>
          <p><strong>{{ t('hotel.freeCancellation') }}:</strong> {{ hotel.freeCancellation ? '✓' : '✗' }}</p>
        </div>
        
        <div v-if="hotel.amenities && hotel.amenities.length > 0" class="modal-amenities">
          <strong>{{ t('hotel.amenities') }}:</strong>
          <div class="amenity-list">
            <span v-for="amenity in hotel.amenities.slice(0, 6)" :key="amenity" class="amenity-item">✓ {{ amenity }}</span>
          </div>
        </div>
      </div>

      <!-- Price Breakdown -->
      <div class="modal-section price-breakdown">
        <h4>{{ t('package.totalPrice') }}</h4>
        <div class="price-items">
          <div class="price-item">
            <span>{{ t('common.flight') }}:</span>
            <span>${{ flight.price }}</span>
          </div>
          <div class="price-item">
            <span>{{ t('common.hotel') }} ({{ hotel.nights }} {{ t('common.nights') }}):</span>
            <span>${{ hotel.price }}</span>
          </div>
          <div class="price-item total-row">
            <span><strong>{{ t('common.total') }}:</strong></span>
            <span><strong>${{ travelPackage.finalPrice }}</strong></span>
          </div>
        </div>
      </div>
    </InfoModal>
  </div>
</template>

<script setup lang="ts">
import type { TravelPackage } from '~/types/travel.types'

interface Props {
  travelPackage: TravelPackage
  infoLevel: 'high' | 'low'
  selected: boolean
}

const props = defineProps<Props>()
defineEmits<{ select: [] }>()

const { t, locale } = useI18n()
const showModal = ref(false)

const flight = computed(() => props.travelPackage.flight)
const hotel = computed(() => props.travelPackage.hotel)

const displayImages = computed(() => {
  // Use hotel images instead of flight images
  const images = hotel.value.images || []
  return images.slice(0, 2) // Show first 2 hotel images
})

const stopsText = computed(() => {
  if (flight.value.stops === 0) {
    return t('common.direct')
  }
  return `${flight.value.stops} ${flight.value.stops > 1 ? t('common.stops') : t('common.stop')}`
})

const totalRating = computed(() => {
  const flightRating = flight.value.rating || 0
  const hotelRating = hotel.value.rating || 0
  
  if (flightRating && hotelRating) {
    // Average: convert flight (out of 5) to out of 10 scale, then average with hotel (out of 10)
    return ((flightRating * 2) + hotelRating) / 2
  } else if (flightRating) {
    return flightRating * 2 // Convert to /10 scale
  } else if (hotelRating) {
    return hotelRating
  }
  return null
})

const totalRatingScale = computed(() => {
  return 10 // Always show out of 10 for consistency
})

const packageRefundable = computed(() => {
  // Package is only refundable if both flight and hotel are refundable/have free cancellation
  return flight.value.freeCancellation && hotel.value.freeCancellation
})

const formatNumber = (num: number | undefined): string => {
  if (!num) return '0'
  const formatted = num.toLocaleString()
  if (locale.value === 'fa') {
    return formatted.replace(/\d/g, (d) => '۰۱۲۳۴۵۶۷۸۹'[parseInt(d)] || d)
  } else if (locale.value === 'ar') {
    return formatted.replace(/\d/g, (d) => '٠١٢٣٤٥٦٧٨٩'[parseInt(d)] || d)
  }
  return formatted
}
</script>

<style scoped>
.package-card {
  background: white;
  border: 2px solid #e2e8f0;
  border-radius: 1rem;
  overflow: hidden;
  cursor: pointer;
  transition: all 0.2s;
  position: relative;
}

.package-card:hover {
  border-color: #667eea;
  box-shadow: 0 8px 24px rgba(102, 126, 234, 0.15);
  transform: translateY(-2px);
}

.package-card.selected {
  border-color: #667eea;
  background: linear-gradient(to bottom, #f7faff, white);
  box-shadow: 0 12px 32px rgba(102, 126, 234, 0.25);
}

.images-row {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 0;
  height: 200px;
}

.image-container {
  position: relative;
  overflow: hidden;
}

.image-container img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.3s;
}

.package-card:hover .image-container img {
  transform: scale(1.05);
}

.cancellation-badge {
  position: absolute;
  top: 1rem;
  left: 1rem;
  padding: 0.375rem 0.75rem;
  background: #48bb78;
  color: white;
  border-radius: 1rem;
  font-size: 0.75rem;
  font-weight: 600;
  z-index: 10;
  box-shadow: 0 2px 8px rgba(72, 187, 120, 0.3);
}

[dir="rtl"] .cancellation-badge {
  left: auto;
  right: 1rem;
}

.package-header {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  padding: 1.5rem;
  border-bottom: 2px solid #e2e8f0;
}

.title-row {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  margin-bottom: 0.25rem;
}

.package-title h3 {
  font-size: 1.25rem;
  font-weight: 700;
  color: #2d3748;
  margin: 0;
}

.total-rating {
  display: flex;
  align-items: center;
  gap: 0.25rem;
  padding: 0.25rem 0.625rem;
  background: #fef3c7;
  border-radius: 1rem;
  font-size: 0.9375rem;
  font-weight: 600;
}

.rating-star {
  font-size: 0.875rem;
}

.rating-value {
  color: #92400e;
}

.package-description {
  font-size: 0.875rem;
  color: #718096;
}

.package-pricing {
  text-align: right;
}

[dir="rtl"] .package-pricing {
  text-align: left;
}

.final-price {
  font-size: 2rem;
  font-weight: 700;
  color: #667eea;
  line-height: 1;
}

.price-label {
  font-size: 0.75rem;
  color: #a0aec0;
  text-transform: uppercase;
  margin-top: 0.25rem;
  font-weight: 600;
}

.package-section {
  padding: 1.5rem;
  border-bottom: 1px solid #f7fafc;
}

.package-section:last-of-type {
  border-bottom: none;
}

.package-section h4 {
  font-size: 1rem;
  font-weight: 700;
  color: #2d3748;
  margin-bottom: 1rem;
  display: flex;
  align-items: center;
  gap: 0.5rem;
}

.section-content {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.flight-segment {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

.segment-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0 0.25rem;
}

.segment-label {
  font-size: 0.75rem;
  font-weight: 600;
  color: #667eea;
  text-transform: uppercase;
  letter-spacing: 0.025em;
}

.segment-day {
  font-size: 0.75rem;
  font-weight: 500;
  color: #718096;
}

.main-row {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
}

.flight-info,
.hotel-info {
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
}

.airline-name-row {
  display: flex;
  align-items: center;
  gap: 0.625rem;
}

.airline-logo-inline {
  width: 45px;
  height: 22px;
  flex-shrink: 0;
}

.airline-logo-inline img {
  width: 100%;
  height: 100%;
  object-fit: contain;
}

.flight-info strong,
.hotel-info strong {
  font-size: 1.0625rem;
  color: #2d3748;
}

.flight-number {
  font-size: 0.8125rem;
  color: #718096;
}

.aircraft-info {
  font-size: 0.75rem;
  color: #a0aec0;
  font-weight: 500;
}

.hotel-location {
  font-size: 0.8125rem;
  color: #718096;
}

.section-price {
  text-align: right;
  font-size: 1.125rem;
  font-weight: 700;
  color: #4a5568;
}

[dir="rtl"] .section-price {
  text-align: left;
}

.route-summary {
  display: grid;
  grid-template-columns: auto 1fr auto;
  gap: 1rem;
  align-items: center;
  padding: 0.75rem;
  background: #f7fafc;
  border-radius: 0.5rem;
}

.route-point {
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
}

.time {
  font-size: 1.125rem;
  font-weight: 700;
  color: #2d3748;
}

.city {
  font-size: 0.8125rem;
  color: #718096;
}

.route-middle {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.25rem;
  position: relative;
}

.duration {
  font-size: 0.8125rem;
  font-weight: 600;
  color: #4a5568;
}

.route-line {
  width: 100%;
  height: 2px;
  background: #cbd5e0;
  position: relative;
}

.route-line::after {
  content: '✈';
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  padding: 0 0.5rem;
  color: #667eea;
  font-size: 0.875rem;
}

.route-line::after {
  transform: translate(-50%, -50%) rotate(180deg);
}

.stops {
  font-size: 0.75rem;
  color: #a0aec0;
}

.hotel-info-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0.625rem;
  background: #f7fafc;
  border-radius: 0.5rem;
  font-size: 0.875rem;
  color: #4a5568;
}

.details-row {
  display: flex;
  gap: 1rem;
  font-size: 0.8125rem;
  color: #4a5568;
  flex-wrap: wrap;
}

.highlight {
  color: #48bb78;
  font-weight: 600;
}

.info-button {
  width: 28px;
  height: 28px;
  padding: 0;
  background: #f7fafc;
  border: 1px solid #e2e8f0;
  border-radius: 50%;
  color: #a0aec0;
  font-size: 1rem;
  cursor: pointer;
  transition: all 0.2s;
  display: flex;
  align-items: center;
  justify-content: center;
  opacity: 0.7;
  flex-shrink: 0;
}

.info-button:hover {
  opacity: 1;
  background: #edf2f7;
  border-color: #cbd5e0;
  color: #667eea;
  transform: scale(1.1);
}

.info-icon {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 20px;
  height: 20px;
  font-size: 0.9375rem;
  font-weight: 600;
  font-style: normal;
}

/* Modal Styles */
.modal-header {
  margin-bottom: 1.5rem;
  padding-bottom: 1rem;
  border-bottom: 2px solid #e2e8f0;
}

.modal-header h3 {
  font-size: 1.5rem;
  font-weight: 700;
  color: #2d3748;
  margin-bottom: 0.25rem;
}

.modal-subtitle {
  font-size: 0.9375rem;
  color: #718096;
}

.modal-section {
  margin-bottom: 1.5rem;
  padding-bottom: 1.5rem;
  border-bottom: 1px solid #e2e8f0;
}

.modal-section:last-child {
  border-bottom: none;
}

.modal-section h4 {
  font-size: 1.0625rem;
  font-weight: 600;
  color: #2d3748;
  margin-bottom: 0.75rem;
}

.modal-details {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  padding: 0.75rem;
  background: #f7fafc;
  border-radius: 0.5rem;
}

.modal-details p {
  font-size: 0.875rem;
  color: #4a5568;
  margin: 0;
}

.modal-amenities {
  margin-top: 0.75rem;
}

.modal-amenities strong {
  font-size: 0.875rem;
  color: #2d3748;
  display: block;
  margin-bottom: 0.5rem;
}

.amenity-list {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
}

.amenity-item {
  font-size: 0.8125rem;
  color: #4a5568;
  padding: 0.25rem 0.625rem;
  background: #edf2f7;
  border-radius: 0.25rem;
}

.price-breakdown {
  background: #f7fafc;
  padding: 1rem;
  border-radius: 0.5rem;
}

.price-items {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

.price-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-size: 0.875rem;
  color: #4a5568;
}

.total-row {
  padding-top: 0.5rem;
  border-top: 2px solid #e2e8f0;
  margin-top: 0.5rem;
  font-size: 1.0625rem;
  color: #2d3748;
}

</style>
