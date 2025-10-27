<template>
  <div 
    class="package-card" 
    :class="{ selected }"
    @click="$emit('select')"
  >
    <div class="package-header">
      <h3>Complete Package</h3>
      <div class="price">
        <span v-if="package.discount" class="original-price">${{ package.totalPrice }}</span>
        <span class="final-price">${{ package.finalPrice }}</span>
      </div>
    </div>

    <div class="package-content">
      <div class="flight-section">
        <div class="section-title">✈️ Flight</div>
        <div class="flight-info">
          <div class="airline">{{ package.flight.airline }} {{ package.flight.flightNumber }}</div>
          <div class="route">
            {{ package.flight.departure.city }} → {{ package.flight.arrival.city }}
          </div>
          <div class="time">
            {{ package.flight.departure.time }} - {{ package.flight.arrival.time }}
          </div>
          <div class="duration">{{ package.flight.duration }}</div>
          
          <template v-if="infoLevel === 'high'">
            <div v-if="package.flight.rating" class="rating">
              ⭐ {{ package.flight.rating }} ({{ package.flight.reviews }} reviews)
            </div>
            <div v-if="package.flight.features" class="features">
              <span v-for="feature in package.flight.features" :key="feature" class="feature-tag">
                {{ feature }}
              </span>
            </div>
          </template>
        </div>
      </div>

      <div class="divider"></div>

      <div class="hotel-section">
        <div class="section-title">🏨 Hotel</div>
        <div class="hotel-info">
          <div class="hotel-name">{{ package.hotel.name }}</div>
          <div class="hotel-stars">{{ '⭐'.repeat(package.hotel.stars) }}</div>
          <div class="hotel-location">{{ package.hotel.location.district }}, {{ package.hotel.location.city }}</div>
          <div class="nights">{{ package.hotel.nights }} nights - ${{ package.hotel.pricePerNight }}/night</div>
          
          <template v-if="infoLevel === 'high'">
            <div v-if="package.hotel.rating" class="rating">
              ⭐ {{ package.hotel.rating }} ({{ package.hotel.reviews }} reviews)
            </div>
            <div v-if="package.hotel.amenities" class="amenities">
              <span v-for="amenity in package.hotel.amenities.slice(0, 4)" :key="amenity" class="amenity-tag">
                {{ amenity }}
              </span>
            </div>
          </template>
        </div>
      </div>
    </div>

    <div v-if="package.discount" class="discount-badge">
      Save ${{ package.discount }}
    </div>
  </div>
</template>

<script setup lang="ts">
import type { TravelPackage } from '~/types/travel.types'

interface Props {
  package: TravelPackage
  infoLevel: 'high' | 'low'
  selected: boolean
}

defineProps<Props>()
defineEmits<{ select: [] }>()
</script>

<style scoped>
.package-card {
  background: white;
  border: 2px solid #e2e8f0;
  border-radius: 0.75rem;
  padding: 1.5rem;
  cursor: pointer;
  transition: all 0.2s;
  position: relative;
  overflow: hidden;
}

.package-card:hover {
  border-color: #667eea;
  box-shadow: 0 4px 12px rgba(102, 126, 234, 0.15);
  transform: translateY(-2px);
}

.package-card.selected {
  border-color: #667eea;
  background: linear-gradient(to bottom, #f7faff, white);
  box-shadow: 0 8px 24px rgba(102, 126, 234, 0.25);
}

.package-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 1rem;
}

.package-header h3 {
  font-size: 1.125rem;
  font-weight: 700;
  color: #2d3748;
}

.price {
  text-align: right;
}

.original-price {
  display: block;
  font-size: 0.875rem;
  color: #a0aec0;
  text-decoration: line-through;
}

.final-price {
  display: block;
  font-size: 1.5rem;
  font-weight: 700;
  color: #667eea;
}

.package-content {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.section-title {
  font-weight: 600;
  color: #4a5568;
  margin-bottom: 0.5rem;
}

.flight-info, .hotel-info {
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
  font-size: 0.875rem;
}

.airline, .hotel-name {
  font-weight: 600;
  color: #2d3748;
}

.route, .hotel-location {
  color: #4a5568;
}

.time, .duration, .nights {
  color: #718096;
}

.divider {
  height: 1px;
  background: #e2e8f0;
  margin: 0.5rem 0;
}

.rating {
  color: #718096;
  font-size: 0.875rem;
  margin-top: 0.5rem;
}

.features, .amenities {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  margin-top: 0.5rem;
}

.feature-tag, .amenity-tag {
  display: inline-block;
  padding: 0.25rem 0.5rem;
  background: #edf2f7;
  border-radius: 0.25rem;
  font-size: 0.75rem;
  color: #4a5568;
}

.discount-badge {
  position: absolute;
  top: 1rem;
  right: 1rem;
  background: #48bb78;
  color: white;
  padding: 0.25rem 0.75rem;
  border-radius: 1rem;
  font-size: 0.75rem;
  font-weight: 600;
}

.hotel-stars {
  font-size: 0.875rem;
}
</style>

