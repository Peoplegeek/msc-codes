<template>
  <div 
    class="package-card" 
    :class="{ selected }"
    @click="$emit('select')"
  >
    <!-- Package Badges -->
    <div class="package-badges">
      <span v-if="travelPackage.discountPercentage && travelPackage.discountPercentage > 0" class="badge discount">
        Save {{ travelPackage.discountPercentage }}%
      </span>
      <span v-if="travelPackage.tags" v-for="tag in travelPackage.tags.slice(0, 2)" :key="tag" class="badge">
        {{ tag }}
      </span>
    </div>

    <!-- Total Price Section -->
    <div class="package-header">
      <div class="package-title">
        <h3>Complete Travel Package</h3>
        <p class="package-description">Flight + {{ travelPackage.hotel.nights }} nights accommodation</p>
      </div>
      <div class="package-pricing">
        <div v-if="travelPackage.savingsAmount && infoLevel === 'high'" class="savings-badge">
          Save ${{ travelPackage.savingsAmount }}
        </div>
        <div v-if="travelPackage.totalPrice !== travelPackage.finalPrice" class="original-total">
          ${{ travelPackage.totalPrice }}
        </div>
        <div class="final-price">${{ travelPackage.finalPrice }}</div>
        <div class="price-label">Total for {{ travelPackage.hotel.nights }} nights</div>
      </div>
    </div>

    <!-- Flight Section -->
    <div class="package-section flight-section">
      <div class="section-header">
        <h4>✈️ Flight Details</h4>
        <div v-if="flight.tags && flight.tags.length > 0" class="inline-tags">
          <span v-for="tag in flight.tags" :key="tag" class="inline-tag">{{ tag }}</span>
        </div>
      </div>
      
      <div class="flight-info">
        <div class="airline-row">
          <div class="airline-name">
            <strong>{{ flight.airline }}</strong>
            <span class="flight-number">{{ flight.flightNumber }}</span>
          </div>
          <div class="flight-price">${{ flight.price }}</div>
        </div>

        <div class="route-summary">
          <div class="route-time">
            <span class="time">{{ flight.departure.time }}</span>
            <span class="city">{{ flight.departure.city }}</span>
          </div>
          <div class="route-duration">
            <div class="duration-line"></div>
            <span class="duration-text">{{ flight.duration }}</span>
            <span class="stops-text">{{ flight.stops === 0 ? 'Direct' : `${flight.stops} stop${flight.stops > 1 ? 's' : ''}` }}</span>
          </div>
          <div class="route-time">
            <span class="time">{{ flight.arrival.time }}</span>
            <span class="city">{{ flight.arrival.city }}</span>
          </div>
        </div>

        <template v-if="infoLevel === 'high'">
          <div class="flight-details">
            <div v-if="flight.aircraft" class="detail-item">
              <span class="icon">✈️</span>
              <span>{{ flight.aircraft }}</span>
            </div>
            <div class="detail-item">
              <span class="icon">🧳</span>
              <span>{{ flight.baggage.checked }}</span>
            </div>
            <div v-if="flight.rating" class="detail-item">
              <span class="icon">⭐</span>
              <span>{{ flight.rating }} ({{ flight.reviews }} reviews)</span>
            </div>
          </div>

          <div v-if="flight.amenities && flight.amenities.length > 0" class="flight-amenities">
            <span v-for="amenity in flight.amenities.slice(0, 3)" :key="amenity" class="amenity">
              ✓ {{ amenity }}
            </span>
          </div>
        </template>
      </div>
    </div>

    <!-- Hotel Section -->
    <div class="package-section hotel-section">
      <div class="section-header">
        <h4>🏨 Hotel Details</h4>
        <div v-if="hotel.sustainableBadge" class="inline-tag sustainable">🌱 Sustainable</div>
      </div>
      
      <div class="hotel-info">
        <div class="hotel-row">
          <div class="hotel-name">
            <strong>{{ hotel.name }}</strong>
            <div class="hotel-meta">
              <span class="stars">{{ '⭐'.repeat(hotel.stars) }}</span>
              <span v-if="infoLevel === 'high' && hotel.rating" class="rating">
                {{ hotel.rating }} {{ hotel.ratingDescription }}
              </span>
            </div>
          </div>
          <div class="hotel-price">
            <div class="per-night">${{ hotel.pricePerNight }}/night</div>
            <div class="total">${{ hotel.price }} total</div>
          </div>
        </div>

        <div class="hotel-location">
          📍 {{ hotel.location.district }}
          <span v-if="infoLevel === 'high' && hotel.location.distanceToCenter">
            • {{ hotel.location.distanceToCenter }}
          </span>
        </div>

        <template v-if="infoLevel === 'high'">
          <div class="room-info">
            <strong>{{ hotel.roomType }}</strong>
            <div class="room-specs">
              <span v-if="hotel.bedType">🛏️ {{ hotel.bedType }}</span>
              <span v-if="hotel.roomSize">📐 {{ hotel.roomSize }}</span>
            </div>
          </div>

          <div v-if="hotel.breakfastIncluded" class="breakfast-tag">
            ✓ Breakfast included
          </div>

          <div v-if="hotel.popularAmenities && hotel.popularAmenities.length > 0" class="hotel-amenities">
            <span v-for="amenity in hotel.popularAmenities.slice(0, 4)" :key="amenity" class="amenity">
              ✓ {{ amenity }}
            </span>
          </div>

          <div v-if="hotel.freeCancellation" class="cancellation-info">
            <span class="check-icon">✓</span>
            {{ hotel.cancellationPolicy }}
          </div>

          <div v-if="hotel.roomsLeft && hotel.roomsLeft < 5" class="urgency">
            ⚠️ Only {{ hotel.roomsLeft }} rooms left!
          </div>
        </template>

        <template v-else>
          <div class="hotel-basic-info">
            <span v-if="hotel.breakfastIncluded">✓ Breakfast included</span>
          </div>
        </template>
      </div>
    </div>

    <!-- Package Benefits (High Info Only) -->
    <div v-if="infoLevel === 'high'" class="package-benefits">
      <h4>Package Benefits:</h4>
      <div class="benefits-list">
        <div class="benefit-item">✓ Best price guarantee</div>
        <div class="benefit-item">✓ Instant confirmation</div>
        <div v-if="hotel.freeCancellation" class="benefit-item">✓ Free cancellation</div>
        <div v-if="travelPackage.discountPercentage && travelPackage.discountPercentage > 0" class="benefit-item">
          ✓ Package discount applied
        </div>
      </div>
    </div>

    <!-- Selection Indicator -->
    <div v-if="selected" class="selection-indicator">
      ✓ Selected Package
    </div>
  </div>
</template>

<script setup lang="ts">
import type { TravelPackage } from '~/types/travel.types'
import { computed } from 'vue'

interface Props {
  travelPackage: TravelPackage
  infoLevel: 'high' | 'low'
  selected: boolean
}

const props = defineProps<Props>()
defineEmits<{ select: [] }>()

const flight = computed(() => props.travelPackage.flight)
const hotel = computed(() => props.travelPackage.hotel)
</script>

<style scoped>
.package-card {
  background: white;
  border: 2px solid #e2e8f0;
  border-radius: 1rem;
  padding: 1.5rem;
  cursor: pointer;
  transition: all 0.2s;
  position: relative;
}

.package-card:hover {
  border-color: #667eea;
  box-shadow: 0 8px 24px rgba(102, 126, 234, 0.2);
  transform: translateY(-2px);
}

.package-card.selected {
  border-color: #667eea;
  background: linear-gradient(to bottom, #f7faff, white);
  box-shadow: 0 12px 32px rgba(102, 126, 234, 0.3);
}

.package-badges {
  display: flex;
  gap: 0.5rem;
  margin-bottom: 1rem;
  flex-wrap: wrap;
}

.badge {
  display: inline-block;
  padding: 0.375rem 0.875rem;
  border-radius: 1rem;
  font-size: 0.75rem;
  font-weight: 600;
  background: #edf2f7;
  color: #4a5568;
  border: 1px solid #e2e8f0;
}

.badge.discount {
  background: linear-gradient(135deg, #f093fb 0%, #f5576c 100%);
  color: white;
  border: none;
  font-size: 0.875rem;
  padding: 0.5rem 1rem;
}

.package-header {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: 1.5rem;
  margin-bottom: 1.5rem;
  padding-bottom: 1.5rem;
  border-bottom: 2px solid #e2e8f0;
}

.package-title h3 {
  font-size: 1.5rem;
  font-weight: 700;
  color: #2d3748;
  margin-bottom: 0.5rem;
}

.package-description {
  font-size: 0.875rem;
  color: #718096;
}

.package-pricing {
  text-align: right;
  flex-shrink: 0;
}

.savings-badge {
  display: inline-block;
  padding: 0.375rem 0.875rem;
  background: #48bb78;
  color: white;
  border-radius: 1rem;
  font-size: 0.75rem;
  font-weight: 700;
  margin-bottom: 0.5rem;
}

.original-total {
  font-size: 1rem;
  color: #a0aec0;
  text-decoration: line-through;
  margin-bottom: 0.25rem;
}

.final-price {
  font-size: 2.25rem;
  font-weight: 800;
  color: #667eea;
  line-height: 1;
  margin-bottom: 0.25rem;
}

.price-label {
  font-size: 0.75rem;
  color: #718096;
}

.package-section {
  margin-bottom: 1.5rem;
  padding: 1.25rem;
  background: #f7fafc;
  border-radius: 0.75rem;
}

.section-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 1rem;
}

.section-header h4 {
  font-size: 1rem;
  font-weight: 700;
  color: #2d3748;
}

.inline-tags {
  display: flex;
  gap: 0.5rem;
}

.inline-tag {
  padding: 0.25rem 0.625rem;
  background: white;
  border-radius: 0.5rem;
  font-size: 0.75rem;
  color: #4a5568;
  border: 1px solid #e2e8f0;
}

.inline-tag.sustainable {
  background: #f0fff4;
  color: #22543d;
  border-color: #9ae6b4;
}

.airline-row,
.hotel-row {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  margin-bottom: 1rem;
}

.airline-name strong,
.hotel-name strong {
  font-size: 1.125rem;
  color: #2d3748;
  display: block;
  margin-bottom: 0.25rem;
}

.flight-number {
  font-size: 0.875rem;
  color: #718096;
}

.flight-price,
.hotel-price {
  text-align: right;
}

.flight-price {
  font-size: 1.25rem;
  font-weight: 700;
  color: #4a5568;
}

.hotel-price .per-night {
  font-size: 0.875rem;
  color: #718096;
  margin-bottom: 0.25rem;
}

.hotel-price .total {
  font-size: 1.125rem;
  font-weight: 700;
  color: #4a5568;
}

.route-summary {
  display: grid;
  grid-template-columns: 1fr auto 1fr;
  gap: 1rem;
  align-items: center;
  margin-bottom: 1rem;
  padding: 1rem;
  background: white;
  border-radius: 0.5rem;
}

.route-time {
  display: flex;
  flex-direction: column;
}

.route-time:last-child {
  align-items: flex-end;
}

.route-time .time {
  font-size: 1.25rem;
  font-weight: 700;
  color: #2d3748;
  margin-bottom: 0.25rem;
}

.route-time .city {
  font-size: 0.875rem;
  color: #718096;
}

.route-duration {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.5rem;
  min-width: 80px;
}

.duration-line {
  width: 100%;
  height: 2px;
  background: #cbd5e0;
  position: relative;
}

.duration-text {
  font-size: 0.875rem;
  font-weight: 600;
  color: #4a5568;
}

.stops-text {
  font-size: 0.75rem;
  color: #718096;
}

.flight-details {
  display: flex;
  gap: 1rem;
  flex-wrap: wrap;
  margin-bottom: 0.75rem;
}

.detail-item {
  display: flex;
  align-items: center;
  gap: 0.375rem;
  font-size: 0.875rem;
  color: #4a5568;
}

.icon {
  font-size: 1rem;
}

.flight-amenities,
.hotel-amenities {
  display: flex;
  flex-wrap: wrap;
  gap: 0.75rem;
}

.amenity {
  font-size: 0.75rem;
  color: #4a5568;
}

.hotel-meta {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  margin-top: 0.25rem;
}

.stars {
  font-size: 0.875rem;
}

.rating {
  font-size: 0.875rem;
  color: #4a5568;
  font-weight: 600;
}

.hotel-location {
  font-size: 0.875rem;
  color: #4a5568;
  margin-bottom: 1rem;
}

.room-info {
  padding: 0.75rem;
  background: white;
  border-radius: 0.5rem;
  margin-bottom: 0.75rem;
}

.room-info strong {
  display: block;
  color: #2d3748;
  margin-bottom: 0.5rem;
}

.room-specs {
  display: flex;
  gap: 1rem;
  font-size: 0.875rem;
  color: #718096;
}

.breakfast-tag {
  display: inline-block;
  padding: 0.5rem 0.875rem;
  background: #f0fff4;
  color: #22543d;
  border-radius: 0.5rem;
  font-size: 0.875rem;
  font-weight: 600;
  margin-bottom: 0.75rem;
}

.hotel-basic-info {
  font-size: 0.875rem;
  color: #22543d;
  font-weight: 600;
  margin-top: 0.5rem;
}

.cancellation-info {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.75rem;
  background: white;
  border-radius: 0.5rem;
  font-size: 0.875rem;
  color: #22543d;
  margin-top: 0.75rem;
}

.check-icon {
  color: #48bb78;
  font-weight: bold;
}

.urgency {
  padding: 0.75rem;
  background: #fff5f5;
  border: 1px solid #fc8181;
  border-radius: 0.5rem;
  font-size: 0.875rem;
  color: #9b2c2c;
  font-weight: 600;
  text-align: center;
  margin-top: 0.75rem;
}

.package-benefits {
  padding: 1.25rem;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  border-radius: 0.75rem;
  margin-bottom: 1rem;
}

.package-benefits h4 {
  font-size: 1rem;
  font-weight: 700;
  margin-bottom: 0.75rem;
}

.benefits-list {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 0.5rem;
}

.benefit-item {
  font-size: 0.875rem;
  font-weight: 500;
}

.selection-indicator {
  position: absolute;
  top: 1rem;
  right: 1rem;
  padding: 0.5rem 1rem;
  background: #48bb78;
  color: white;
  border-radius: 0.5rem;
  font-weight: 700;
  font-size: 0.875rem;
  box-shadow: 0 4px 12px rgba(72, 187, 120, 0.4);
}
</style>
