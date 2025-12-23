<template>
  <div class="thankyou-container">
    <div class="thankyou-card">
      <div class="success-icon">✓</div>
      
      <h1 class="title">{{ t('thankYou.title') }}</h1>
      
      <p class="message">
        {{ t('thankYou.message') }}
      </p>

      <div class="situation-summary">
        <h2>{{ t('thankYou.summaryTitle') }}</h2>
        <div class="summary-items">
          <div class="summary-item">
            <span class="label">{{ t('thankYou.infoLevel') }}</span>
            <span class="value">{{ situation1InfoLevel }}</span>
          </div>
          <div class="summary-item">
            <span class="label">{{ t('thankYou.duration') }}</span>
            <span class="value">{{ formatDuration(situation1Duration) }}</span>
          </div>
          <div class="summary-item">
            <span class="label">{{ t('thankYou.decisionProcess') }}</span>
            <span class="value">{{ decisionProcessLabel }}</span>
          </div>
        </div>
      </div>

      <div class="selection-summary">
        <h2>{{ t('thankYou.selectionTitle') }}</h2>
        <div v-if="isCombined && selectedPackage" class="package-summary">
          <div class="summary-section">
            <h3>✈️ {{ t('thankYou.flightTitle') }}</h3>
            <p>{{ selectedPackage.flight.airline }} {{ selectedPackage.flight.flightNumber }}</p>
            <p>{{ selectedPackage.flight.departure.city }} → {{ selectedPackage.flight.arrival.city }}</p>
          </div>
          <div class="summary-section">
            <h3>🏨 {{ t('thankYou.hotelTitle') }}</h3>
            <p>{{ selectedPackage.hotel.name }}</p>
            <p>{{ selectedPackage.hotel.location.city }}</p>
          </div>
          <div class="total-price">
            {{ t('common.total') }}: ${{ selectedPackage.finalPrice }}
          </div>
        </div>

        <div v-else-if="selectedFlight && selectedHotel" class="sequential-summary">
          <div class="summary-section">
            <h3>✈️ {{ t('thankYou.flightTitle') }}</h3>
            <p>{{ selectedFlight.airline }} {{ selectedFlight.flightNumber }}</p>
            <p>{{ selectedFlight.departure.city }} → {{ selectedFlight.arrival.city }}</p>
          </div>
          <div class="summary-section">
            <h3>🏨 {{ t('thankYou.hotelTitle') }}</h3>
            <p>{{ selectedHotel.name }}</p>
            <p>{{ selectedHotel.location.city }}</p>
          </div>
          <div class="total-price">
            {{ t('common.total') }}: ${{ selectedFlight.price + selectedHotel.price }}
          </div>
        </div>
      </div>

      <div class="conductor-notice">
        <div class="notice-icon">⚠️</div>
        <div class="notice-content">
          <h3>{{ t('thankYou.conductorTitle') }}</h3>
          <p>
            {{ t('thankYou.conductorMessage') }}
          </p>
        </div>
      </div>

      <div class="progress-indicator">
        <div class="progress-bar">
          <div class="progress-fill" style="width: 50%"></div>
        </div>
        <p class="progress-text">{{ t('thankYou.progressText') }}</p>
      </div>

      <button class="continue-button" @click="continueToSituation2">
        {{ t('thankYou.continueButton') }}
      </button>
    </div>
  </div>
</template>

<script setup lang="ts">
const router = useRouter()
const { session, getSituationDuration } = useExperimentSession()
const { condition, isCombined, moveToNextSituation } = useExperimentCondition()
const { getPackageById, getFlightById, getHotelById } = useTravelPackages()
const { t } = useI18n()
const { trackPageEnter, trackPageExit, trackButtonClick } = usePupilTracking()

if (!session.value || !session.value.situation1) {
  router.push('/')
}

const pageEnterTime = ref(0)

onMounted(() => {
  pageEnterTime.value = Date.now()
  trackPageEnter('thank_you_intermediate')
})

onUnmounted(() => {
  const dwellTime = Date.now() - pageEnterTime.value
  trackPageExit('thank_you_intermediate', dwellTime)
})

const situation1Duration = getSituationDuration(1)

const situation1InfoLevel = computed(() => {
  return session.value?.situation1?.infoLevel === 'high' ? t('thankYou.highInfo') : t('thankYou.lowInfo')
})

const decisionProcessLabel = computed(() => {
  return isCombined.value ? t('thankYou.combined') : t('thankYou.sequential')
})

const selectedPackage = computed(() => {
  const packageId = session.value?.situation1?.selections.packageId
  if (packageId && condition.value) {
    return getPackageById(packageId, condition.value.culture)
  }
  return null
})

const selectedFlight = computed(() => {
  const flightId = session.value?.situation1?.selections.flightId
  if (flightId) {
    return getFlightById(flightId)
  }
  return null
})

const selectedHotel = computed(() => {
  const hotelId = session.value?.situation1?.selections.hotelId
  if (hotelId) {
    return getHotelById(hotelId)
  }
  return null
})

const formatDuration = (seconds: number): string => {
  const mins = Math.floor(seconds / 60)
  const secs = seconds % 60
  return condition.value?.culture === 'iranian' ? `${mins}د ${secs}ث` : `${mins}m ${secs}s`
}

const continueToSituation2 = () => {
  trackButtonClick('continue_to_situation_2', 'navigate', {
    situation_1_duration: situation1Duration,
    situation_1_info_level: session.value?.situation1?.infoLevel
  })
  moveToNextSituation()
  router.push('/onboarding/situation-2')
}
</script>

<style scoped>
.thankyou-container {
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  padding: 2rem;
}

.thankyou-card {
  background: white;
  border-radius: 1rem;
  padding: 3rem;
  max-width: 800px;
  width: 100%;
  box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3);
}

.success-icon {
  width: 80px;
  height: 80px;
  background: linear-gradient(135deg, #48bb78 0%, #38a169 100%);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 3rem;
  color: white;
  margin: 0 auto 2rem;
}

.title {
  font-size: 2rem;
  font-weight: 700;
  color: #2d3748;
  text-align: center;
  margin-bottom: 1rem;
}

.message {
  text-align: center;
  color: #4a5568;
  font-size: 1.125rem;
  margin-bottom: 2rem;
}

.situation-summary, .selection-summary {
  margin-bottom: 2rem;
  padding: 1.5rem;
  background: #f7fafc;
  border-radius: 0.5rem;
}

.situation-summary h2, .selection-summary h2 {
  font-size: 1.25rem;
  font-weight: 600;
  color: #2d3748;
  margin-bottom: 1rem;
}

.summary-items {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 1rem;
}

.summary-item {
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
}

.label {
  font-size: 0.875rem;
  color: #718096;
}

.value {
  font-size: 1rem;
  font-weight: 600;
  color: #2d3748;
}

.package-summary, .sequential-summary {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.summary-section {
  padding: 1rem;
  background: white;
  border-radius: 0.5rem;
}

.summary-section h3 {
  font-size: 1rem;
  font-weight: 600;
  color: #2d3748;
  margin-bottom: 0.5rem;
}

.summary-section p {
  color: #4a5568;
  margin-bottom: 0.25rem;
}

.total-price {
  font-size: 1.5rem;
  font-weight: 700;
  color: #667eea;
  text-align: center;
  padding: 1rem;
  background: white;
  border-radius: 0.5rem;
}

.conductor-notice {
  display: flex;
  gap: 1rem;
  padding: 1.5rem;
  background: #fff5f5;
  border: 2px solid #fc8181;
  border-radius: 0.5rem;
  margin-bottom: 2rem;
}

.notice-icon {
  font-size: 2rem;
  flex-shrink: 0;
}

.notice-content h3 {
  font-size: 1.125rem;
  font-weight: 600;
  color: #742a2a;
  margin-bottom: 0.5rem;
}

.notice-content p {
  color: #9b2c2c;
  line-height: 1.6;
  margin: 0;
}

.progress-indicator {
  margin-bottom: 2rem;
}

.progress-bar {
  width: 100%;
  height: 8px;
  background: #e2e8f0;
  border-radius: 4px;
  overflow: hidden;
  margin-bottom: 0.5rem;
}

.progress-fill {
  height: 100%;
  background: linear-gradient(135deg, #48bb78 0%, #38a169 100%);
  transition: width 0.3s ease;
}

.progress-text {
  text-align: center;
  font-size: 0.875rem;
  color: #718096;
  margin: 0;
}

.continue-button {
  width: 100%;
  padding: 1.25rem;
  font-size: 1.125rem;
  font-weight: 600;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  border: none;
  border-radius: 0.5rem;
  cursor: pointer;
  transition: all 0.2s;
}

.continue-button:hover {
  transform: translateY(-2px);
  box-shadow: 0 10px 20px rgba(102, 126, 234, 0.4);
}

.continue-button:active {
  transform: translateY(0);
}
</style>

