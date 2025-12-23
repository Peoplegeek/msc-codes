<template>
  <div class="booking-container">
    <div class="booking-header">
      <div class="situation-indicator">
        {{ t('common.situation') }} {{ currentSituation }} {{ t('common.of') }} ۲
      </div>
      <h1>{{ t('booking.title') }}</h1>
      <p class="route-info">{{ routeDescription }}</p>
      <p class="info-level-badge" :class="infoLevelClass">
        {{ infoLevelLabel }}
      </p>
    </div>

    <div class="booking-content">
      <CombinedBooking v-if="isCombined" />
      <SequentialBooking v-else />
    </div>
  </div>
</template>

<script setup lang="ts">
const router = useRouter()
const { condition, isCombined, getCurrentInfoLevel } = useExperimentCondition()
const { session } = useExperimentSession()
const { t } = useI18n()
const { trackPageEnter, trackPageExit } = usePupilTracking()

if (!condition.value || !session.value) {
  router.push('/')
}

const pageEnterTime = ref(0)

onMounted(() => {
  pageEnterTime.value = Date.now()
  trackPageEnter('booking')
})

onUnmounted(() => {
  const dwellTime = Date.now() - pageEnterTime.value
  trackPageExit('booking', dwellTime)
})

const currentSituation = computed(() => condition.value?.currentSituation || 1)

const routeDescription = computed(() => {
  const city = condition.value?.culture === 'iranian' ? t('cities.tehran') : t('cities.baghdad')
  const istanbul = t('cities.istanbul')
  return `${city} → ${istanbul} (۳ ${t('booking.nights')})`
})

const infoLevelLabel = computed(() => {
  const level = getCurrentInfoLevel()
  return level === 'high' ? t('booking.detailedInfo') : t('booking.essentialInfo')
})

const infoLevelClass = computed(() => {
  const level = getCurrentInfoLevel()
  return level === 'high' ? 'info-high' : 'info-low'
})
</script>

<style scoped>
.booking-container {
  min-height: 100vh;
  background: #f7fafc;
  padding: 2rem;
}

.booking-header {
  text-align: center;
  margin-bottom: 2rem;
}

.situation-indicator {
  display: inline-block;
  padding: 0.5rem 1rem;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  border-radius: 2rem;
  font-size: 0.875rem;
  font-weight: 600;
  margin-bottom: 1rem;
}

.booking-header h1 {
  font-size: 2rem;
  font-weight: 700;
  color: #2d3748;
  margin-bottom: 0.5rem;
}

.route-info {
  font-size: 1.125rem;
  color: #4a5568;
  margin-bottom: 1rem;
}

.info-level-badge {
  display: inline-block;
  padding: 0.5rem 1.5rem;
  border-radius: 2rem;
  font-size: 0.875rem;
  font-weight: 600;
}

.info-level-badge.info-high {
  background: #ebf8ff;
  color: #2c5282;
  border: 2px solid #4299e1;
}

.info-level-badge.info-low {
  background: #f7fafc;
  color: #2d3748;
  border: 2px solid #cbd5e0;
}

.booking-content {
  max-width: 1400px;
  margin: 0 auto;
}
</style>
