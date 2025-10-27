<template>
  <div 
    class="hotel-card" 
    :class="{ selected }"
    @click="$emit('select')"
  >
    <!-- Badges -->
    <div class="badges">
      <span v-if="hotel.sustainableBadge" class="badge sustainable">🌱 Sustainable</span>
      <span v-if="hotel.freeCancellation" class="badge free-cancel">Free cancellation</span>
    </div>

    <div class="hotel-header">
      <div class="hotel-info">
        <h3>{{ hotel.name }}</h3>
        <div class="stars-rating">
          <span class="stars">{{ '⭐'.repeat(hotel.stars) }}</span>
          <span v-if="infoLevel === 'high' && hotel.rating" class="rating-badge">
            <span class="score">{{ hotel.rating }}</span>
            <span class="description">{{ hotel.ratingDescription }}</span>
          </span>
        </div>
        <div class="location-info">
          <span class="district">{{ hotel.location.district }}</span>
          <span v-if="infoLevel === 'high' && hotel.location.distanceToCenter" class="distance">
            • {{ hotel.location.distanceToCenter }}
          </span>
        </div>
      </div>
      
      <div class="pricing">
        <div v-if="hotel.originalPricePerNight && infoLevel === 'high'" class="original-price">
          ${{ hotel.originalPricePerNight }}/night
        </div>
        <div class="price-per-night">${{ hotel.pricePerNight }}<span class="per-night">/night</span></div>
        <div class="total-price">${{ hotel.price }} total</div>
        <div class="nights-info">{{ hotel.nights }} nights</div>
        <div v-if="infoLevel === 'high' && hotel.taxesAndFees" class="taxes-note">
          +${{ hotel.taxesAndFees }} taxes & fees
        </div>
      </div>
    </div>

    <template v-if="infoLevel === 'high'">
      <!-- Room Details -->
      <div class="room-details">
        <div class="room-type">
          <strong>{{ hotel.roomType }}</strong>
        </div>
        <div class="room-specs">
          <span v-if="hotel.bedType" class="spec">🛏️ {{ hotel.bedType }}</span>
          <span v-if="hotel.roomSize" class="spec">📐 {{ hotel.roomSize }}</span>
          <span v-if="hotel.maxGuests" class="spec">👥 Up to {{ hotel.maxGuests }} guests</span>
        </div>
      </div>

      <!-- Breakfast Info -->
      <div v-if="hotel.breakfastIncluded" class="breakfast-included">
        ✓ Breakfast included in price
      </div>

      <!-- Popular Amenities -->
      <div v-if="hotel.popularAmenities && hotel.popularAmenities.length > 0" class="popular-amenities">
        <div class="amenities-title">Popular amenities:</div>
        <div class="amenities-list">
          <span v-for="amenity in hotel.popularAmenities" :key="amenity" class="amenity-item">
            ✓ {{ amenity }}
          </span>
        </div>
      </div>

      <!-- All Amenities -->
      <div v-if="hotel.amenities && hotel.amenities.length > 6" class="all-amenities-count">
        + {{ hotel.amenities.length - 4 }} more amenities
      </div>

      <!-- Cancellation Policy -->
      <div v-if="hotel.cancellationPolicy" class="cancellation-policy">
        <span class="policy-icon">✓</span>
        <span class="policy-text">{{ hotel.cancellationPolicy }}</span>
      </div>

      <!-- Payment Options -->
      <div v-if="hotel.paymentOptions && hotel.paymentOptions.length > 0" class="payment-options">
        <span v-for="option in hotel.paymentOptions" :key="option" class="payment-option">
          {{ option }}
        </span>
      </div>

      <!-- Urgency Message -->
      <div v-if="hotel.roomsLeft && hotel.roomsLeft < 5" class="urgency-message">
        ⚠️ Only {{ hotel.roomsLeft }} rooms left at this price!
      </div>

      <!-- Reviews Count -->
      <div v-if="hotel.reviews" class="reviews-count">
        Based on {{ hotel.reviews.toLocaleString() }} verified reviews
      </div>

      <!-- Distance from Airport -->
      <div v-if="hotel.distanceFromAirport" class="airport-distance">
        🛫 {{ hotel.distanceFromAirport }}
      </div>
    </template>

    <!-- Low Info Summary -->
    <template v-else>
      <div class="low-info-summary">
        <div class="summary-item">
          <span class="label">Room:</span>
          <span class="value">{{ hotel.roomType }}</span>
        </div>
        <div v-if="hotel.breakfastIncluded" class="summary-item breakfast">
          ✓ Breakfast included
        </div>
      </div>
    </template>
  </div>
</template>

<script setup lang="ts">
import type { Hotel } from '~/types/travel.types'

interface Props {
  hotel: Hotel
  infoLevel: 'high' | 'low'
  selected: boolean
}

defineProps<Props>()
defineEmits<{ select: [] }>()
</script>

<style scoped>
.hotel-card {
  background: white;
  border: 2px solid #e2e8f0;
  border-radius: 0.75rem;
  padding: 1.5rem;
  cursor: pointer;
  transition: all 0.2s;
  position: relative;
}

.hotel-card:hover {
  border-color: #667eea;
  box-shadow: 0 4px 12px rgba(102, 126, 234, 0.15);
  transform: translateY(-2px);
}

.hotel-card.selected {
  border-color: #667eea;
  background: linear-gradient(to bottom, #f7faff, white);
  box-shadow: 0 8px 24px rgba(102, 126, 234, 0.25);
}

.badges {
  display: flex;
  gap: 0.5rem;
  margin-bottom: 1rem;
  flex-wrap: wrap;
}

.badge {
  display: inline-block;
  padding: 0.375rem 0.75rem;
  border-radius: 1rem;
  font-size: 0.75rem;
  font-weight: 600;
}

.badge.sustainable {
  background: #f0fff4;
  color: #22543d;
  border: 1px solid #9ae6b4;
}

.badge.free-cancel {
  background: #ebf8ff;
  color: #2c5282;
  border: 1px solid #90cdf4;
}

.hotel-header {
  display: flex;
  justify-content: space-between;
  gap: 1.5rem;
  margin-bottom: 1.5rem;
  padding-bottom: 1.5rem;
  border-bottom: 1px solid #e2e8f0;
}

.hotel-info h3 {
  font-size: 1.125rem;
  font-weight: 700;
  color: #2d3748;
  margin-bottom: 0.75rem;
}

.stars-rating {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  margin-bottom: 0.5rem;
}

.stars {
  font-size: 0.875rem;
}

.rating-badge {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.25rem 0.75rem;
  background: #2d3748;
  color: white;
  border-radius: 0.5rem;
  font-size: 0.875rem;
}

.score {
  font-weight: 700;
  font-size: 1rem;
}

.description {
  font-size: 0.75rem;
}

.location-info {
  font-size: 0.875rem;
  color: #4a5568;
  display: flex;
  align-items: center;
  gap: 0.5rem;
}

.district {
  font-weight: 500;
}

.distance {
  color: #718096;
  font-size: 0.75rem;
}

.pricing {
  text-align: right;
  flex-shrink: 0;
}

.original-price {
  font-size: 0.875rem;
  color: #a0aec0;
  text-decoration: line-through;
  margin-bottom: 0.25rem;
}

.price-per-night {
  font-size: 1.125rem;
  font-weight: 700;
  color: #2d3748;
  margin-bottom: 0.25rem;
}

.per-night {
  font-size: 0.75rem;
  font-weight: 400;
  color: #718096;
}

.total-price {
  font-size: 1.75rem;
  font-weight: 700;
  color: #667eea;
  margin-bottom: 0.25rem;
}

.nights-info {
  font-size: 0.75rem;
  color: #718096;
  margin-bottom: 0.25rem;
}

.taxes-note {
  font-size: 0.75rem;
  color: #a0aec0;
}

.room-details {
  margin-bottom: 1rem;
  padding: 1rem;
  background: #f7fafc;
  border-radius: 0.5rem;
}

.room-type {
  margin-bottom: 0.75rem;
  color: #2d3748;
}

.room-specs {
  display: flex;
  flex-wrap: wrap;
  gap: 1rem;
}

.spec {
  font-size: 0.875rem;
  color: #4a5568;
}

.breakfast-included {
  padding: 0.75rem;
  background: #f0fff4;
  border: 1px solid #9ae6b4;
  border-radius: 0.5rem;
  color: #22543d;
  font-weight: 600;
  font-size: 0.875rem;
  margin-bottom: 1rem;
}

.popular-amenities {
  margin-bottom: 1rem;
}

.amenities-title {
  font-weight: 600;
  color: #2d3748;
  margin-bottom: 0.75rem;
  font-size: 0.875rem;
}

.amenities-list {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 0.5rem;
}

.amenity-item {
  font-size: 0.875rem;
  color: #4a5568;
}

.all-amenities-count {
  font-size: 0.875rem;
  color: #667eea;
  cursor: pointer;
  margin-bottom: 1rem;
}

.cancellation-policy {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.75rem;
  background: #f0fff4;
  border-radius: 0.5rem;
  margin-bottom: 1rem;
}

.policy-icon {
  color: #48bb78;
  font-weight: bold;
  font-size: 1.125rem;
}

.policy-text {
  font-size: 0.875rem;
  color: #22543d;
  font-weight: 500;
}

.payment-options {
  display: flex;
  gap: 0.5rem;
  flex-wrap: wrap;
  margin-bottom: 1rem;
}

.payment-option {
  padding: 0.375rem 0.75rem;
  background: #edf2f7;
  border: 1px solid #e2e8f0;
  border-radius: 0.25rem;
  font-size: 0.75rem;
  color: #4a5568;
}

.urgency-message {
  padding: 0.75rem;
  background: #fff5f5;
  border: 1px solid #fc8181;
  border-radius: 0.5rem;
  font-size: 0.875rem;
  color: #9b2c2c;
  font-weight: 600;
  text-align: center;
  margin-bottom: 1rem;
}

.reviews-count {
  font-size: 0.75rem;
  color: #a0aec0;
  margin-bottom: 0.75rem;
}

.airport-distance {
  font-size: 0.875rem;
  color: #718096;
}

.low-info-summary {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

.summary-item {
  display: flex;
  gap: 0.5rem;
  font-size: 0.875rem;
}

.summary-item .label {
  color: #718096;
}

.summary-item .value {
  color: #2d3748;
  font-weight: 500;
}

.summary-item.breakfast {
  color: #22543d;
  font-weight: 600;
}
</style>
