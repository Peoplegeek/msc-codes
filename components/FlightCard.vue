<template>
  <div 
    class="flight-card" 
    :class="{ selected }"
    @click="$emit('select')"
  >
    <div class="flight-header">
      <div class="airline-info">
        <h3>{{ flight.airline }}</h3>
        <span class="flight-number">{{ flight.flightNumber }}</span>
      </div>
      <div class="price">${{ flight.price }}</div>
    </div>

    <div class="flight-details">
      <div class="route-info">
        <div class="departure">
          <div class="city">{{ flight.departure.city }}</div>
          <div class="time">{{ flight.departure.time }}</div>
          <div class="date">{{ flight.departure.date }}</div>
        </div>
        <div class="duration-arrow">
          <div class="arrow">→</div>
          <div class="duration">{{ flight.duration }}</div>
        </div>
        <div class="arrival">
          <div class="city">{{ flight.arrival.city }}</div>
          <div class="time">{{ flight.arrival.time }}</div>
          <div class="date">{{ flight.arrival.date }}</div>
        </div>
      </div>

      <template v-if="infoLevel === 'high'">
        <div v-if="flight.rating" class="rating">
          ⭐ {{ flight.rating }} ({{ flight.reviews }} reviews)
        </div>
        
        <div class="additional-info">
          <div class="info-item">
            <span class="label">Class:</span>
            <span class="value">{{ flight.class }}</span>
          </div>
          <div class="info-item">
            <span class="label">Available seats:</span>
            <span class="value">{{ flight.availableSeats }}</span>
          </div>
        </div>

        <div v-if="flight.features" class="features">
          <span v-for="feature in flight.features" :key="feature" class="feature-tag">
            {{ feature }}
          </span>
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

.flight-header {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  margin-bottom: 1rem;
}

.airline-info h3 {
  font-size: 1.125rem;
  font-weight: 700;
  color: #2d3748;
  margin-bottom: 0.25rem;
}

.flight-number {
  font-size: 0.875rem;
  color: #718096;
}

.price {
  font-size: 1.5rem;
  font-weight: 700;
  color: #667eea;
}

.route-info {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 1rem;
  margin-bottom: 1rem;
}

.departure, .arrival {
  flex: 1;
}

.departure {
  text-align: left;
}

.arrival {
  text-align: right;
}

.city {
  font-size: 1rem;
  font-weight: 600;
  color: #2d3748;
  margin-bottom: 0.25rem;
}

.time {
  font-size: 1.125rem;
  font-weight: 700;
  color: #4a5568;
}

.date {
  font-size: 0.75rem;
  color: #718096;
  margin-top: 0.25rem;
}

.duration-arrow {
  text-align: center;
  color: #718096;
}

.arrow {
  font-size: 1.5rem;
}

.duration {
  font-size: 0.75rem;
  margin-top: 0.25rem;
}

.rating {
  color: #718096;
  font-size: 0.875rem;
  margin-bottom: 0.75rem;
}

.additional-info {
  display: flex;
  gap: 1.5rem;
  margin-bottom: 0.75rem;
}

.info-item {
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

.features {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
}

.feature-tag {
  display: inline-block;
  padding: 0.25rem 0.5rem;
  background: #edf2f7;
  border-radius: 0.25rem;
  font-size: 0.75rem;
  color: #4a5568;
}
</style>

