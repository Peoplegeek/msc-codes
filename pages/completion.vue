<template>
  <div class="completion-container">
    <div class="completion-card">
      <div class="success-icon">🎉</div>
      
      <h1 class="title">{{ t('completion.title') }}</h1>
      
      <p class="message">
        {{ t('completion.message') }}
      </p>

      <div class="participant-summary">
        <h2>{{ t('completion.participantTitle') }}</h2>
        <div class="summary-items">
          <div class="summary-item">
            <span class="label">{{ t('completion.participantId') }}</span>
            <span class="value">{{ session?.participantId }}</span>
          </div>
          <div class="summary-item">
            <span class="label">{{ t('completion.culture') }}</span>
            <span class="value">{{ cultureLabel }}</span>
          </div>
          <div class="summary-item">
            <span class="label">{{ t('completion.decisionProcess') }}</span>
            <span class="value">{{ decisionProcessLabel }}</span>
          </div>
          <div class="summary-item">
            <span class="label">{{ t('completion.totalDuration') }}</span>
            <span class="value">{{ formatDuration(totalDuration) }}</span>
          </div>
        </div>
      </div>

      <div class="situations-summary">
        <div class="situation-card">
          <h3>📋 {{ t('completion.situation1') }}</h3>
          <div class="situation-info">
            <p><strong>{{ t('completion.infoLevel') }}</strong> {{ situation1InfoLevel }}</p>
            <p><strong>{{ t('completion.duration') }}</strong> {{ formatDuration(situation1Duration) }}</p>
          </div>
          <div class="selection-details">
            <div v-if="situation1Package" class="package-info">
              <p>✈️ {{ situation1Package.flight.airline }} - ${{ situation1Package.flight.price }}</p>
              <p>🏨 {{ situation1Package.hotel.name }} - ${{ situation1Package.hotel.price }}</p>
              <p class="total">{{ t('common.total') }}: ${{ situation1Package.finalPrice }}</p>
            </div>
            <div v-else-if="situation1Flight && situation1Hotel" class="sequential-info">
              <p>✈️ {{ situation1Flight.airline }} - ${{ situation1Flight.price }}</p>
              <p>🏨 {{ situation1Hotel.name }} - ${{ situation1Hotel.price }}</p>
              <p class="total">{{ t('common.total') }}: ${{ situation1Flight.price + situation1Hotel.price }}</p>
            </div>
          </div>
        </div>

        <div class="situation-card">
          <h3>📋 {{ t('completion.situation2') }}</h3>
          <div class="situation-info">
            <p><strong>{{ t('completion.infoLevel') }}</strong> {{ situation2InfoLevel }}</p>
            <p><strong>{{ t('completion.duration') }}</strong> {{ formatDuration(situation2Duration) }}</p>
          </div>
          <div class="selection-details">
            <div v-if="situation2Package" class="package-info">
              <p>✈️ {{ situation2Package.flight.airline }} - ${{ situation2Package.flight.price }}</p>
              <p>🏨 {{ situation2Package.hotel.name }} - ${{ situation2Package.hotel.price }}</p>
              <p class="total">{{ t('common.total') }}: ${{ situation2Package.finalPrice }}</p>
            </div>
            <div v-else-if="situation2Flight && situation2Hotel" class="sequential-info">
              <p>✈️ {{ situation2Flight.airline }} - ${{ situation2Flight.price }}</p>
              <p>🏨 {{ situation2Hotel.name }} - ${{ situation2Hotel.price }}</p>
              <p class="total">{{ t('common.total') }}: ${{ situation2Flight.price + situation2Hotel.price }}</p>
            </div>
          </div>
        </div>
      </div>

      <div class="info-order-summary">
        <h3>{{ t('completion.infoOrderTitle') }}</h3>
        <div class="order-visualization">
          <div class="order-step">
            <span class="step-number">۱</span>
            <span class="step-label">{{ situation1InfoLevel }}</span>
          </div>
          <div class="arrow">→</div>
          <div class="order-step">
            <span class="step-number">۲</span>
            <span class="step-label">{{ situation2InfoLevel }}</span>
          </div>
        </div>
      </div>

      <div class="next-steps">
        <p class="info-text">
          {{ t('completion.nextStepsInfo') }}
        </p>
        <button class="restart-button" @click="restartExperiment">
          {{ t('completion.restartButton') }}
        </button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
const router = useRouter()
const { session, getSituationDuration } = useExperimentSession()
const { condition, isCombined } = useExperimentCondition()
const { getPackageById, getFlightById, getHotelById } = useTravelPackages()
const { t } = useI18n()
const { trackPageEnter, trackPageExit, trackButtonClick } = usePupilTracking()

if (!session.value || !session.value.situation2) {
  router.push('/')
}

const pageEnterTime = ref(0)

onMounted(() => {
  pageEnterTime.value = Date.now()
  trackPageEnter('completion')
})

onUnmounted(() => {
  const dwellTime = Date.now() - pageEnterTime.value
  trackPageExit('completion', dwellTime)
})

const situation1Duration = getSituationDuration(1)
const situation2Duration = getSituationDuration(2)
const totalDuration = situation1Duration + situation2Duration

const cultureLabel = computed(() => {
  return session.value?.culture === 'iranian' 
    ? `🇮🇷 ${t('completion.iranian')}` 
    : `🇮🇶 ${t('completion.iraqi')}`
})

const decisionProcessLabel = computed(() => {
  return isCombined.value ? t('completion.combined') : t('completion.sequential')
})

const situation1InfoLevel = computed(() => {
  return session.value?.situation1?.infoLevel === 'high' ? t('completion.highInfo') : t('completion.lowInfo')
})

const situation2InfoLevel = computed(() => {
  return session.value?.situation2?.infoLevel === 'high' ? t('completion.highInfo') : t('completion.lowInfo')
})

const situation1Package = computed(() => {
  const packageId = session.value?.situation1?.selections.packageId
  if (packageId && session.value) {
    return getPackageById(packageId, session.value.culture)
  }
  return null
})

const situation2Package = computed(() => {
  const packageId = session.value?.situation2?.selections.packageId
  if (packageId && session.value) {
    return getPackageById(packageId, session.value.culture)
  }
  return null
})

const situation1Flight = computed(() => {
  const flightId = session.value?.situation1?.selections.flightId
  return flightId ? getFlightById(flightId) : null
})

const situation1Hotel = computed(() => {
  const hotelId = session.value?.situation1?.selections.hotelId
  return hotelId ? getHotelById(hotelId) : null
})

const situation2Flight = computed(() => {
  const flightId = session.value?.situation2?.selections.flightId
  return flightId ? getFlightById(flightId) : null
})

const situation2Hotel = computed(() => {
  const hotelId = session.value?.situation2?.selections.hotelId
  return hotelId ? getHotelById(hotelId) : null
})

const formatDuration = (seconds: number): string => {
  const mins = Math.floor(seconds / 60)
  const secs = seconds % 60
  return condition.value?.culture === 'iranian' ? `${mins}د ${secs}ث` : `${mins}m ${secs}s`
}

const restartExperiment = () => {
  trackButtonClick('restart_experiment', 'restart', {
    total_duration: totalDuration,
    situation_1_duration: situation1Duration,
    situation_2_duration: situation2Duration
  })
  router.push('/')
}
</script>

<style scoped>
.completion-container {
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  padding: 2rem;
}

.completion-card {
  background: white;
  border-radius: 1rem;
  padding: 3rem;
  max-width: 900px;
  width: 100%;
  box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3);
  max-height: 90vh;
  overflow-y: auto;
}

.success-icon {
  font-size: 4rem;
  text-align: center;
  margin-bottom: 1.5rem;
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
  line-height: 1.6;
}

.participant-summary {
  margin-bottom: 2rem;
  padding: 1.5rem;
  background: #f7fafc;
  border-radius: 0.5rem;
}

.participant-summary h2 {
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

.situations-summary {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 1.5rem;
  margin-bottom: 2rem;
}

.situation-card {
  padding: 1.5rem;
  background: #f7fafc;
  border: 2px solid #e2e8f0;
  border-radius: 0.5rem;
}

.situation-card h3 {
  font-size: 1.125rem;
  font-weight: 600;
  color: #2d3748;
  margin-bottom: 1rem;
}

.situation-info {
  margin-bottom: 1rem;
}

.situation-info p {
  color: #4a5568;
  margin-bottom: 0.5rem;
  font-size: 0.9rem;
}

.selection-details {
  padding: 1rem;
  background: white;
  border-radius: 0.5rem;
}

.package-info p,
.sequential-info p {
  color: #4a5568;
  margin-bottom: 0.5rem;
}

.total {
  font-weight: 700;
  color: #667eea;
  font-size: 1.125rem;
  margin-top: 0.5rem;
  padding-top: 0.5rem;
  border-top: 1px solid #e2e8f0;
}

.info-order-summary {
  padding: 1.5rem;
  background: #ebf8ff;
  border-radius: 0.5rem;
  margin-bottom: 2rem;
}

.info-order-summary h3 {
  font-size: 1.125rem;
  font-weight: 600;
  color: #2c5282;
  margin-bottom: 1rem;
  text-align: center;
}

.order-visualization {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 1.5rem;
}

.order-step {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.5rem;
}

.step-number {
  width: 36px;
  height: 36px;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: 600;
}

.step-label {
  font-size: 0.9rem;
  font-weight: 600;
  color: #2c5282;
}

.arrow {
  font-size: 1.5rem;
  color: #4299e1;
}

.next-steps {
  text-align: center;
  padding-top: 2rem;
  border-top: 1px solid #e2e8f0;
}

.info-text {
  color: #718096;
  margin-bottom: 1.5rem;
  line-height: 1.6;
}

.restart-button {
  padding: 1rem 2rem;
  font-size: 1rem;
  font-weight: 600;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  border: none;
  border-radius: 0.5rem;
  cursor: pointer;
  transition: transform 0.2s, box-shadow 0.2s;
}

.restart-button:hover {
  transform: translateY(-2px);
  box-shadow: 0 10px 20px rgba(102, 126, 234, 0.4);
}

.restart-button:active {
  transform: translateY(0);
}
</style>
