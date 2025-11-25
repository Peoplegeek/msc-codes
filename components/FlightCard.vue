<template>
  <div 
    class="flight-card" 
    :class="{ selected }"
    @click="$emit('select')"
  >
    <!-- Free Cancellation Badge -->
    <!-- <div v-if="flight.freeCancellation" class="cancellation-badge">
      {{ t('flight.freeCancellation') }}
    </div> -->

    <div class="flight-header">
      <div class="airline-info">
        <div class="airline-name-row">
          <!-- Airline Logo -->
          <div v-if="flight.airlineLogo" class="airline-logo-inline">
            <img :src="flight.airlineLogo" :alt="flight.airline">
          </div>
          <h3>{{ flight.airline }}</h3>
          <!-- Info Button -->
          <button :title="t('common.moreInfo')" class="info-button" @click.stop="showModal = true">
            <span class="info-icon">ℹ</span>
          </button>
        </div>
        <span v-if="infoLevel === 'high'" class="flight-number">{{ flight.flightNumber }}</span>
        <span v-if="infoLevel === 'high' && flight.aircraft" class="aircraft-info">{{ flight.aircraft }}</span>
      </div>
      <div class="price-info">
        <div v-if="infoLevel === 'high' && flight.originalPrice" class="original-price">${{ flight.originalPrice }}</div>
        <div class="price">${{ flight.price }}</div>
      </div>
    </div>

    <div class="flight-details">
      <!-- Outbound Flight -->
      <div class="flight-segment outbound">
        <div class="segment-header">
          <span class="segment-label">{{ t('flight.outbound') }}</span>
          <span class="segment-day">{{ t('days.tuesday') }}</span>
        </div>
        <div class="route-info">
          <div class="departure">
            <div class="time">{{ flight.departure.time }}</div>
            <div class="location">{{ flight.departure.city }}</div>
          </div>
          
          <div class="journey-info">
            <div class="duration">{{ flight.duration }}</div>
            <div class="route-line" />
            <div class="stops-text">{{ stopsText }}</div>
          </div>
          
          <div class="arrival">
            <div class="time">{{ flight.arrival.time }}</div>
            <div class="location">{{ flight.arrival.city }}</div>
          </div>
        </div>
      </div>

      <!-- Return Flight -->
      <div class="flight-segment return">
        <div class="segment-header">
          <span class="segment-label">{{ t('flight.return') }}</span>
          <span class="segment-day">{{ t('days.saturday') }}</span>
        </div>
        <div class="route-info row-reverse">
          <div class="departure">
            <div class="time">{{ flight.return.departureTime }}</div>
            <div class="location">{{ flight.arrival.city }}</div>
          </div>
          <div class="journey-info">
            <div class="duration">{{ flight.return.duration }}</div>
            <div class="route-line" />
            <div class="stops-text">{{ stopsText }}</div>
          </div>          
          <div class="arrival">
            <div class="time">{{ flight.return.arrivalTime }}</div>
            <div class="location">{{ flight.departure.city }}</div>
          </div>
        </div>
      </div>

      <!-- HIGH INFORMATION LEVEL -->
      <template v-if="infoLevel === 'high'">
        <!-- Rating & Reviews -->
        <div v-if="flight.rating" class="rating-section">
          <span class="rating-score">⭐ {{ flight.rating }}/5</span>
          <span class="rating-reviews">({{ formatNumber(flight.reviews) }} {{ t('common.reviews') }})</span>
        </div>

        <!-- Baggage -->
        <div class="baggage-info">
          <div class="baggage-item">
            <span class="icon">🎒</span>
            <span>{{ flight.baggage.cabin }}</span>
          </div>
          <div class="baggage-item">
            <span class="icon">🧳</span>
            <span>{{ flight.baggage.checked }}</span>
          </div>
        </div>

        <!-- Key Features (Top 3) -->
        <div v-if="flight.features && flight.features.length > 0" class="features-list">
          <div v-for="feature in flight.features.slice(0, 3)" :key="feature" class="feature-item">
            <span class="check">✓</span> {{ feature }}
          </div>
        </div>

        <!-- Refund Policy -->
        <div class="policy-badge">
          <span v-if="flight.refundable" class="refundable">{{ t('flight.refundable') }}</span>
          <span v-else class="non-refundable">{{ t('flight.nonRefundable') }}</span>
        </div>
      </template>

      <!-- LOW INFORMATION - Cancellation Policy -->
      <template v-else>
        <div class="details-row">
          <span v-if="flight.freeCancellation" class="highlight">{{ t('flight.freeCancellation') }}</span>
        </div>
      </template>
    </div>

    <!-- Info Modal for Low Information -->
    <InfoModal :show="showModal" @close="showModal = false">
      <div class="modal-header">
        <h3>{{ flight.airline }} {{ flight.flightNumber }}</h3>
        <p class="modal-subtitle">{{ flight.aircraft }}</p>
      </div>

      <div class="modal-section">
        <h4>{{ t('flight.rating') }}</h4>
        <div class="rating-display">
          <span class="rating-score">⭐ {{ flight.rating }}/5</span>
          <span>({{ formatNumber(flight.reviews) }} {{ t('common.reviews') }})</span>
        </div>
      </div>

      <div class="modal-section">
        <h4>{{ t('flight.baggage') }}</h4>
        <div class="baggage-display">
          <div>🎒 {{ flight.baggage.cabin }}</div>
          <div>🧳 {{ flight.baggage.checked }}</div>
        </div>
      </div>

      <div v-if="flight.amenities && flight.amenities.length > 0" class="modal-section">
        <h4>{{ t('flight.amenities') }}</h4>
        <div class="amenities-display">
          <div v-for="amenity in flight.amenities" :key="amenity" class="amenity-item">
            ✓ {{ amenity }}
          </div>
        </div>
      </div>

      <div v-if="flight.features && flight.features.length > 0" class="modal-section">
        <h4>{{ t('flight.features') }}</h4>
        <div class="features-display">
          <div v-for="feature in flight.features" :key="feature" class="feature-item">
            ✓ {{ feature }}
          </div>
        </div>
      </div>

      <div class="modal-section">
        <div class="policy-display">
          <span v-if="flight.refundable">✓ {{ t('flight.refundable') }}</span>
          <span v-else>✗ {{ t('flight.nonRefundable') }}</span>
        </div>
      </div>
    </InfoModal>
  </div>
</template>

<script setup lang="ts">
import type { Flight } from '~/types/travel.types'

interface Props {
  flight: Flight
  infoLevel: 'high' | 'low'
  selected: boolean
}

const props = defineProps<Props>()
defineEmits<{ select: [] }>()

const { t, locale } = useI18n()
const showModal = ref(false)

const stopsText = computed(() => {
  if (props.flight.stops === 0) {
    return t('common.direct')
  }
  return `${props.flight.stops} ${props.flight.stops > 1 ? t('common.stops') : t('common.stop')}`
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
.flight-card {
  background: white;
  border: 2px solid #e2e8f0;
  border-radius: 0.75rem;
  overflow: hidden;
  cursor: pointer;
  transition: all 0.2s;
  position: relative;
  padding: 1.5rem;
}

.flight-card:hover {
  border-color: #667eea;
  box-shadow: 0 4px 12px rgba(102, 126, 234, 0.15);
  transform: translateY(-2px);
}

.flight-card.selected {
  border-color: #667eea;
  background: linear-gradient(to bottom, #f7faff, white);
  box-shadow: 0 8px 24px rgba(102, 126, 234, 0.25);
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
  z-index: 5;
}

[dir="rtl"] .cancellation-badge {
  left: auto;
  right: 1rem;
}

.flight-header {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  margin-bottom: 1rem;
}

.airline-name-row {
  display: flex;
  align-items: center;
  gap: 0.625rem;
  margin-bottom: 0.25rem;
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

.airline-info h3 {
  font-size: 1.125rem;
  font-weight: 700;
  color: #2d3748;
  margin: 0;
}

.flight-number {
  display: block;
  font-size: 0.875rem;
  color: #718096;
  margin-bottom: 0.25rem;
}

.aircraft-info {
  display: block;
  font-size: 0.8125rem;
  color: #a0aec0;
  font-weight: 500;
}

.price-info {
  text-align: right;
}

[dir="rtl"] .price-info {
  text-align: left;
}

.original-price {
  font-size: 0.875rem;
  color: #a0aec0;
  text-decoration: line-through;
  margin-bottom: 0.25rem;
}

.price {
  font-size: 1.75rem;
  font-weight: 700;
  color: #667eea;
}

.flight-details {
  display: flex;
  flex-direction: column;
  gap: 1.25rem;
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
  font-size: 0.8125rem;
  font-weight: 600;
  color: #667eea;
  text-transform: uppercase;
  letter-spacing: 0.025em;
}

.segment-day {
  font-size: 0.8125rem;
  font-weight: 500;
  color: #718096;
}

.route-info {
  display: grid;
  grid-template-columns: 1fr auto 1fr;
  gap: 1rem;
  align-items: center;
  padding: 1rem;
  background: #f7fafc;
  border-radius: 0.5rem;
}

.departure,
.arrival {
  display: flex;
  flex-direction: column;
}

.departure {
  align-items: flex-start;
}

.arrival {
  align-items: flex-end;
}

.time {
  font-size: 1.5rem;
  font-weight: 700;
  color: #2d3748;
  margin-bottom: 0.25rem;
}

.location {
  font-size: 0.875rem;
  color: #4a5568;
}

.journey-info {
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

.stops-text {
  font-size: 0.75rem;
  color: #a0aec0;
}

.rating-section {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.75rem;
  background: #f7fafc;
  border-radius: 0.5rem;
}

.rating-score {
  font-weight: 600;
  color: #2d3748;
  font-size: 1rem;
}

.rating-reviews {
  font-size: 0.875rem;
  color: #718096;
}

.baggage-info {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 0.75rem;
  padding: 0.75rem;
  background: #f7fafc;
  border-radius: 0.5rem;
}

.baggage-item {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  font-size: 0.875rem;
  color: #4a5568;
}

.icon {
  font-size: 1rem;
}

.features-list {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

.feature-item {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  font-size: 0.875rem;
  color: #4a5568;
}

.check {
  color: #48bb78;
  font-weight: bold;
}

.policy-badge {
  display: flex;
  gap: 0.5rem;
}

.policy-badge span {
  display: inline-block;
  padding: 0.375rem 0.75rem;
  border-radius: 0.25rem;
  font-size: 0.75rem;
  font-weight: 600;
  border: 1px solid;
}

.refundable {
  background: #f0fff4;
  color: #22543d;
  border-color: #9ae6b4;
}

.non-refundable {
  background: #fffaf0;
  color: #744210;
  border-color: #fbd38d;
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
  font-size: 1.25rem;
  font-weight: 700;
  color: #2d3748;
  margin-bottom: 0.25rem;
}

.modal-subtitle {
  font-size: 0.875rem;
  color: #718096;
}

.modal-section {
  margin-bottom: 1.5rem;
}

.modal-section h4 {
  font-size: 0.9375rem;
  font-weight: 600;
  color: #2d3748;
  margin-bottom: 0.75rem;
}

.rating-display,
.baggage-display,
.amenities-display,
.features-display {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  padding: 0.75rem;
  background: #f7fafc;
  border-radius: 0.5rem;
}

.rating-display {
  flex-direction: row;
  align-items: center;
}

.amenity-item,
.feature-item {
  font-size: 0.875rem;
  color: #4a5568;
}

.policy-display {
  padding: 0.75rem;
  background: #f7fafc;
  border-radius: 0.5rem;
  font-size: 0.875rem;
  font-weight: 500;
  color: #2d3748;
}
</style>
