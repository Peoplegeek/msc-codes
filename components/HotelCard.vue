<template>
  <div 
    class="hotel-card" 
    :class="{ selected }"
    @click="$emit('select')"
  >
    <div class="hotel-header">
      <div class="hotel-info">
        <h3>{{ hotel.name }}</h3>
        <div class="stars">{{ '⭐'.repeat(hotel.stars) }}</div>
        <div class="location">{{ hotel.location.district }}, {{ hotel.location.city }}</div>
      </div>
      <div class="pricing">
        <div class="price-per-night">${{ hotel.pricePerNight }}/night</div>
        <div class="total-price">${{ hotel.price }} total</div>
        <div class="nights">{{ hotel.nights }} nights</div>
      </div>
    </div>

    <template v-if="infoLevel === 'high'">
      <div v-if="hotel.rating" class="rating">
        ⭐ {{ hotel.rating }} ({{ hotel.reviews }} reviews)
      </div>

      <div class="hotel-details">
        <div class="detail-item">
          <span class="label">Room Type:</span>
          <span class="value">{{ hotel.roomType }}</span>
        </div>
        <div v-if="hotel.distanceFromAirport" class="detail-item">
          <span class="label">Distance:</span>
          <span class="value">{{ hotel.distanceFromAirport }}</span>
        </div>
      </div>

      <div v-if="hotel.features" class="features">
        <h4>Room Features</h4>
        <div class="tags">
          <span v-for="feature in hotel.features" :key="feature" class="tag">
            {{ feature }}
          </span>
        </div>
      </div>

      <div v-if="hotel.amenities" class="amenities">
        <h4>Hotel Amenities</h4>
        <div class="tags">
          <span v-for="amenity in hotel.amenities.slice(0, 6)" :key="amenity" class="tag">
            {{ amenity }}
          </span>
        </div>
      </div>

      <div v-if="hotel.cancellationPolicy" class="cancellation">
        <span class="policy-icon">✓</span>
        {{ hotel.cancellationPolicy }}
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

.hotel-header {
  display: flex;
  justify-content: space-between;
  margin-bottom: 1rem;
}

.hotel-info h3 {
  font-size: 1.125rem;
  font-weight: 700;
  color: #2d3748;
  margin-bottom: 0.5rem;
}

.stars {
  font-size: 0.875rem;
  margin-bottom: 0.25rem;
}

.location {
  font-size: 0.875rem;
  color: #718096;
}

.pricing {
  text-align: right;
}

.price-per-night {
  font-size: 0.875rem;
  color: #718096;
  margin-bottom: 0.25rem;
}

.total-price {
  font-size: 1.5rem;
  font-weight: 700;
  color: #667eea;
}

.nights {
  font-size: 0.75rem;
  color: #718096;
  margin-top: 0.25rem;
}

.rating {
  color: #718096;
  font-size: 0.875rem;
  margin-bottom: 0.75rem;
}

.hotel-details {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  margin-bottom: 1rem;
}

.detail-item {
  font-size: 0.875rem;
}

.label {
  color: #718096;
  margin-right: 0.5rem;
}

.value {
  color: #2d3748;
  font-weight: 600;
}

.features, .amenities {
  margin-bottom: 1rem;
}

.features h4, .amenities h4 {
  font-size: 0.875rem;
  font-weight: 600;
  color: #4a5568;
  margin-bottom: 0.5rem;
}

.tags {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
}

.tag {
  display: inline-block;
  padding: 0.25rem 0.5rem;
  background: #edf2f7;
  border-radius: 0.25rem;
  font-size: 0.75rem;
  color: #4a5568;
}

.cancellation {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.75rem;
  background: #f0fff4;
  border-radius: 0.5rem;
  font-size: 0.875rem;
  color: #22543d;
}

.policy-icon {
  color: #48bb78;
  font-weight: bold;
}
</style>

