<template>
  <div 
    class="flight-card" 
    :class="{ selected }"
    @click="$emit('select')"
  >
    <!-- Tags -->
    <div v-if="flight.tags && flight.tags.length > 0" class="tags">
      <span v-for="tag in flight.tags" :key="tag" class="tag">{{ tag }}</span>
    </div>

    <div class="flight-header">
      <div class="airline-info">
        <h3>{{ flight.airline }}</h3>
        <span class="flight-number">{{ flight.flightNumber }}</span>
        <span v-if="infoLevel === 'high' && flight.aircraft" class="aircraft">{{ flight.aircraft }}</span>
      </div>
      <div class="price-info">
        <div v-if="flight.originalPrice && infoLevel === 'high'" class="original-price">${{ flight.originalPrice }}</div>
        <div class="price">${{ flight.price }}</div>
      </div>
    </div>

    <div class="flight-details">
      <div class="route-info">
        <div class="departure">
          <div class="time">{{ flight.departure.time }}</div>
          <div class="location">{{ flight.departure.airport }}</div>
          <div v-if="infoLevel === 'high' && flight.departure.terminal" class="terminal">{{ flight.departure.terminal }}</div>
        </div>
        
        <div class="journey-info">
          <div class="stops-indicator">
            <div class="line"></div>
            <div class="stop-icon">
              {{ flight.stops === 0 ? '✈' : `${flight.stops}` }}
            </div>
          </div>
          <div class="duration">{{ flight.duration }}</div>
          <div class="stops-text">{{ flight.stops === 0 ? 'Direct' : `${flight.stops} stop${flight.stops > 1 ? 's' : ''}` }}</div>
        </div>
        
        <div class="arrival">
          <div class="time">{{ flight.arrival.time }}</div>
          <div class="location">{{ flight.arrival.airport }}</div>
          <div v-if="infoLevel === 'high' && flight.arrival.terminal" class="terminal">{{ flight.arrival.terminal }}</div>
        </div>
      </div>

      <template v-if="infoLevel === 'high'">
        <!-- Rating -->
        <div v-if="flight.rating" class="rating-section">
          <span class="rating-score">⭐ {{ flight.rating }}</span>
          <span class="rating-reviews">({{ flight.reviews?.toLocaleString() }} reviews)</span>
        </div>

        <!-- Baggage -->
        <div class="baggage-info">
          <div class="baggage-item">
            <span class="icon">🎒</span>
            <span>Cabin: {{ flight.baggage.cabin }}</span>
          </div>
          <div class="baggage-item">
            <span class="icon">🧳</span>
            <span>Checked: {{ flight.baggage.checked }}</span>
          </div>
        </div>

        <!-- Amenities -->
        <div v-if="flight.amenities && flight.amenities.length > 0" class="amenities">
          <span v-for="amenity in flight.amenities.slice(0, 4)" :key="amenity" class="amenity-tag">
            {{ amenity }}
          </span>
        </div>

        <!-- Features -->
        <div v-if="flight.features && flight.features.length > 0" class="features">
          <div v-for="feature in flight.features.slice(0, 3)" :key="feature" class="feature-item">
            <span class="check">✓</span> {{ feature }}
          </div>
        </div>

        <!-- Policies -->
        <div class="policies">
          <span v-if="flight.refundable" class="policy-badge refundable">Refundable</span>
          <span v-else class="policy-badge non-refundable">Non-refundable</span>
          <span v-if="flight.changeable" class="policy-badge">Changes allowed</span>
        </div>

        <!-- Seats availability -->
        <div v-if="flight.availableSeats < 10" class="availability-warning">
          Only {{ flight.availableSeats }} seats left at this price
        </div>
      </template>
    </div>
  </div>
</template>

<script setup lang="ts">
import type { Flight } from '~/types/travel.types'

interface Props {
  flight: Flight
  infoLevel: 'high' | 'low'
  selected: boolean
}

defineProps<Props>()
defineEmits<{ select: [] }>()
</script>

<style scoped>
.flight-card {
  background: white;
  border: 2px solid #e2e8f0;
  border-radius: 0.75rem;
  padding: 1.5rem;
  cursor: pointer;
  transition: all 0.2s;
  position: relative;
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

.tags {
  display: flex;
  gap: 0.5rem;
  margin-bottom: 1rem;
}

.tag {
  display: inline-block;
  padding: 0.25rem 0.75rem;
  background: #48bb78;
  color: white;
  border-radius: 1rem;
  font-size: 0.75rem;
  font-weight: 600;
}

.flight-header {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  margin-bottom: 1.5rem;
  padding-bottom: 1rem;
  border-bottom: 1px solid #e2e8f0;
}

.airline-info h3 {
  font-size: 1.125rem;
  font-weight: 700;
  color: #2d3748;
  margin-bottom: 0.25rem;
}

.flight-number {
  display: block;
  font-size: 0.875rem;
  color: #718096;
  margin-bottom: 0.25rem;
}

.aircraft {
  display: block;
  font-size: 0.75rem;
  color: #a0aec0;
}

.price-info {
  text-align: right;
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

.route-info {
  display: grid;
  grid-template-columns: 1fr auto 1fr;
  gap: 1rem;
  margin-bottom: 1.5rem;
  align-items: center;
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
  margin-bottom: 0.25rem;
}

.terminal {
  font-size: 0.75rem;
  color: #a0aec0;
}

.journey-info {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.5rem;
  min-width: 100px;
}

.stops-indicator {
  position: relative;
  width: 100%;
  height: 24px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.line {
  position: absolute;
  top: 50%;
  left: 0;
  right: 0;
  height: 2px;
  background: #cbd5e0;
}

.stop-icon {
  position: relative;
  background: white;
  padding: 0 0.5rem;
  font-size: 1rem;
  color: #667eea;
  font-weight: 600;
  z-index: 1;
}

.duration {
  font-size: 0.875rem;
  font-weight: 600;
  color: #4a5568;
}

.stops-text {
  font-size: 0.75rem;
  color: #718096;
}

.rating-section {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  margin-bottom: 1rem;
  padding: 0.75rem;
  background: #f7fafc;
  border-radius: 0.5rem;
}

.rating-score {
  font-weight: 600;
  color: #2d3748;
}

.rating-reviews {
  font-size: 0.875rem;
  color: #718096;
}

.baggage-info {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 0.75rem;
  margin-bottom: 1rem;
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

.amenities {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  margin-bottom: 1rem;
}

.amenity-tag {
  display: inline-block;
  padding: 0.375rem 0.75rem;
  background: #edf2f7;
  border-radius: 0.25rem;
  font-size: 0.75rem;
  color: #4a5568;
  border: 1px solid #e2e8f0;
}

.features {
  margin-bottom: 1rem;
}

.feature-item {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  font-size: 0.875rem;
  color: #4a5568;
  margin-bottom: 0.5rem;
}

.check {
  color: #48bb78;
  font-weight: bold;
}

.policies {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  margin-bottom: 1rem;
}

.policy-badge {
  display: inline-block;
  padding: 0.375rem 0.75rem;
  border-radius: 0.25rem;
  font-size: 0.75rem;
  font-weight: 600;
  border: 1px solid;
}

.policy-badge.refundable {
  background: #f0fff4;
  color: #22543d;
  border-color: #9ae6b4;
}

.policy-badge.non-refundable {
  background: #fffaf0;
  color: #744210;
  border-color: #fbd38d;
}

.availability-warning {
  padding: 0.75rem;
  background: #fff5f5;
  border: 1px solid #fc8181;
  border-radius: 0.5rem;
  font-size: 0.875rem;
  color: #9b2c2c;
  font-weight: 600;
  text-align: center;
}
</style>
