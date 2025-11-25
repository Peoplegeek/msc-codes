<template>
  <div 
    class="hotel-card" 
    :class="{ selected }"
    @click="$emit('select')"
  >
    <!-- Hotel Image -->
    <div v-if="hotel.images && hotel.images.length > 0" class="hotel-image">
      <img :src="hotel.images[0]" :alt="hotel.name" />
    </div>

    <!-- Badges (High Info Only) -->
    <div v-if="infoLevel === 'high'" class="badges">
      <span v-if="hotel.sustainableBadge" class="badge sustainable">🌱 {{ t('hotel.sustainable') }}</span>
      <span v-if="hotel.freeCancellation" class="badge free-cancel">{{ t('hotel.freeCancellation') }}</span>
    </div>

    <div class="hotel-header">
      <div class="hotel-info">
        <div class="hotel-name-row">
          <h3>{{ hotel.name }}</h3>
          <!-- Info Button -->
          <button :title="t('common.moreInfo')" class="info-button" @click.stop="showModal = true">
            <span class="info-icon">ℹ</span>
          </button>
        </div>
        <div class="stars-location">
          <span class="stars">{{ '⭐'.repeat(hotel.stars) }}</span>
          <span class="district">{{ hotel.location.district }}</span>
        </div>
      </div>
      
      <div class="pricing">
        <div v-if="infoLevel === 'high' && hotel.originalPricePerNight" class="original-price">
          ${{ hotel.originalPricePerNight }}/{{ t('common.perNight') }}
        </div>
        <div class="price-per-night">${{ hotel.pricePerNight }}<span class="per-night">/{{ t('common.perNight') }}</span></div>
        <div class="total-price">${{ hotel.price }} </div>
        <div class="nights-info">{{ hotel.nights }} {{ t('common.nights') }}</div>
      </div>
    </div>

    <!-- HIGH INFORMATION LEVEL -->
    <template v-if="infoLevel === 'high'">
      <div class="hotel-details">
        <!-- Guest Rating -->
        <div v-if="hotel.rating" class="rating-section">
          <div class="rating-badge">
            <span class="score">{{ hotel.rating }}/10</span>
            <span class="description">{{ hotel.ratingDescription }}</span>
          </div>
          <span class="reviews-count">{{ formatNumber(hotel.reviews) }} {{ t('common.reviews') }}</span>
        </div>

        <!-- Room Details -->
        <div class="room-details">
          <strong>{{ hotel.roomType }}</strong>
          <div class="room-specs">
            <span v-if="hotel.bedType">🛏️ {{ hotel.bedType }}</span>
            <span v-if="hotel.roomSize">📐 {{ hotel.roomSize }}</span>
          </div>
        </div>

        <!-- Breakfast -->
        <div v-if="hotel.breakfastIncluded" class="breakfast-tag">
          ✓ {{ t('hotel.breakfastIncluded') }}
        </div>

        <!-- Popular Amenities -->
        <div v-if="hotel.popularAmenities && hotel.popularAmenities.length > 0" class="amenities-section">
          <div class="amenities-title">{{ t('hotel.popularAmenities') }}</div>
          <div class="amenities-list">
            <span v-for="amenity in hotel.popularAmenities.slice(0, 4)" :key="amenity" class="amenity-item">
              ✓ {{ amenity }}
            </span>
          </div>
        </div>

        <!-- Cancellation Policy -->
        <div v-if="hotel.cancellationPolicy" class="cancellation-info">
          <span class="check-icon">✓</span>
          {{ hotel.cancellationPolicy }}
        </div>
      </div>
    </template>

    <!-- LOW INFORMATION LEVEL -->
    <template v-else>
      <div class="hotel-basic-info">
        <div class="basic-item">{{ hotel.roomType }}</div>
        <div v-if="hotel.breakfastIncluded" class="basic-item breakfast">✓ {{ t('hotel.breakfastIncluded') }}</div>
      </div>
    </template>

    <!-- Info Modal -->
    <InfoModal :show="showModal" @close="showModal = false">
      <div class="modal-header">
        <h3>{{ hotel.name }}</h3>
        <p class="modal-subtitle">{{ '⭐'.repeat(hotel.stars) }} • {{ hotel.location.district }}</p>
      </div>

      <div class="modal-section">
        <h4>{{ t('hotel.rating') }}</h4>
        <div class="rating-display">
          <span class="rating-score">⭐ {{ hotel.rating }}/10</span>
          <span>({{ formatNumber(hotel.reviews) }} {{ t('common.reviews') }})</span>
          <span v-if="hotel.ratingDescription">- {{ hotel.ratingDescription }}</span>
        </div>
      </div>

      <div class="modal-section">
        <h4>{{ t('hotel.roomType') }}</h4>
        <div class="room-display">
          <div><strong>{{ hotel.roomType }}</strong></div>
          <div v-if="hotel.bedType">🛏️ {{ hotel.bedType }}</div>
          <div v-if="hotel.roomSize">📐 {{ hotel.roomSize }}</div>
        </div>
      </div>

      <div v-if="hotel.amenities && hotel.amenities.length > 0" class="modal-section">
        <h4>{{ t('hotel.amenities') }}</h4>
        <div class="amenities-display">
          <div v-for="amenity in hotel.amenities" :key="amenity" class="amenity-item">
            ✓ {{ amenity }}
          </div>
        </div>
      </div>

      <div v-if="hotel.popularAmenities && hotel.popularAmenities.length > 0" class="modal-section">
        <h4>{{ t('hotel.popularAmenities') }}</h4>
        <div class="amenities-display">
          <div v-for="amenity in hotel.popularAmenities" :key="amenity" class="amenity-item">
            ✓ {{ amenity }}
          </div>
        </div>
      </div>

      <div class="modal-section">
        <h4>{{ t('hotel.breakfast') }}</h4>
        <div class="policy-display">
          <span v-if="hotel.breakfastIncluded">✓ {{ t('hotel.breakfastIncluded') }}</span>
          <span v-else>✗ {{ t('hotel.breakfast') }}</span>
        </div>
      </div>

      <div v-if="hotel.cancellationPolicy" class="modal-section">
        <h4>{{ t('hotel.cancellationPolicy') }}</h4>
        <div class="policy-display">
          {{ hotel.cancellationPolicy }}
        </div>
      </div>

      <div class="modal-section">
        <h4>{{ t('common.price') }}</h4>
        <div class="price-display">
          <div class="price-item">
            <span>{{ t('common.perNight') }}:</span>
            <span>${{ hotel.pricePerNight }}</span>
          </div>
          <div class="price-item">
            <span>{{ hotel.nights }} {{ t('common.nights') }}:</span>
            <span><strong>${{ hotel.price }}</strong></span>
          </div>
        </div>
      </div>
    </InfoModal>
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

const { t, locale } = useI18n()
const showModal = ref(false)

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
.hotel-card {
  background: white;
  border: 2px solid #e2e8f0;
  border-radius: 0.75rem;
  overflow: hidden;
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

.hotel-image {
  width: 100%;
  height: 200px;
  overflow: hidden;
  background: #f7fafc;
}

.hotel-image img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.badges {
  position: absolute;
  top: 10px;
  left: 10px;
  display: flex;
  gap: 0.5rem;
  flex-wrap: wrap;
  z-index: 10;
}

.badge {
  display: inline-block;
  padding: 0.375rem 0.75rem;
  border-radius: 1rem;
  font-size: 0.75rem;
  font-weight: 600;
  box-shadow: 0 2px 4px rgba(0,0,0,0.2);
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
  padding: 1.5rem;
  border-bottom: 1px solid #e2e8f0;
}

.hotel-name-row {
  display: flex;
  align-items: center;
  gap: 0.625rem;
  margin-bottom: 0.75rem;
}

.hotel-info h3 {
  font-size: 1.125rem;
  font-weight: 700;
  color: #2d3748;
  margin: 0;
}

.stars-location {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  flex-wrap: wrap;
}

.stars {
  font-size: 0.875rem;
}

.district {
  font-size: 0.875rem;
  color: #4a5568;
  font-weight: 500;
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
}

.hotel-details {
  padding: 1.5rem;
}

.rating-section {
  display: flex;
  align-items: center;
  gap: 1rem;
  margin-bottom: 1rem;
  padding: 0.75rem;
  background: #f7fafc;
  border-radius: 0.5rem;
}

.rating-badge {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.25rem 0.75rem;
  background: #2d3748;
  color: white;
  border-radius: 0.5rem;
}

.score {
  font-weight: 700;
  font-size: 1rem;
}

.description {
  font-size: 0.75rem;
}

.reviews-count {
  font-size: 0.875rem;
  color: #718096;
}

.room-details {
  margin-bottom: 1rem;
  padding: 1rem;
  background: #f7fafc;
  border-radius: 0.5rem;
}

.room-details strong {
  display: block;
  color: #2d3748;
  margin-bottom: 0.5rem;
}

.room-specs {
  display: flex;
  gap: 1rem;
  font-size: 0.875rem;
  color: #4a5568;
}

.breakfast-tag {
  padding: 0.75rem;
  background: #f0fff4;
  border: 1px solid #9ae6b4;
  border-radius: 0.5rem;
  color: #22543d;
  font-weight: 600;
  font-size: 0.875rem;
  margin-bottom: 1rem;
}

.amenities-section {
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

.cancellation-info {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.75rem;
  background: #f0fff4;
  border-radius: 0.5rem;
}

.check-icon {
  color: #48bb78;
  font-weight: bold;
  font-size: 1.125rem;
}

.hotel-basic-info {
  padding: 1.5rem;
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
}

.basic-item {
  font-size: 0.875rem;
  color: #4a5568;
}

.basic-item.breakfast {
  color: #22543d;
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
.room-display,
.amenities-display,
.policy-display,
.price-display {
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
  flex-wrap: wrap;
}

.rating-score {
  font-weight: 600;
  color: #2d3748;
}

.amenity-item {
  font-size: 0.875rem;
  color: #4a5568;
}

.policy-display {
  font-size: 0.875rem;
  font-weight: 500;
  color: #2d3748;
}

.price-display {
  gap: 0.5rem;
}

.price-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-size: 0.875rem;
  color: #4a5568;
}
</style>
