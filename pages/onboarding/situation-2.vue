<template>
  <div class="onboarding-container">
    <div class="onboarding-card">
      <div class="situation-badge">{{ t('onboarding.situation2.badge') }}</div>
      
      <h1 class="title">{{ t('onboarding.situation2.title') }}</h1>
      
      <div class="instructions">
        <p class="intro">
          {{ t('onboarding.situation2.intro') }}
        </p>

        <div class="task-description">
          <h2>{{ t('onboarding.situation2.taskTitle') }}</h2>
          <p>
            {{ t('onboarding.situation2.taskDescription', { city: departureCity, type: bookingType }) }}
          </p>
        </div>

        <div class="process-description">
          <h2>{{ t('onboarding.situation2.processTitle') }}</h2>
          <p v-if="isCombined" v-html="t('onboarding.situation2.processCombined')"></p>
          <p v-else v-html="t('onboarding.situation2.processSequential')"></p>
        </div>

        <div class="info-note">
          <div class="note-icon">ℹ️</div>
          <p>
            <strong>{{ t('onboarding.situation2.infoLevel') }}</strong> {{ infoLevelDescription }}
          </p>
        </div>

        <div class="whats-different">
          <h3>{{ t('onboarding.situation2.whatsDifferent') }}</h3>
          <p>
            {{ infoChangeDescription }}
          </p>
        </div>

        <div class="important-notes">
          <h3>{{ t('onboarding.situation2.rememberTitle') }}</h3>
          <ul>
            <li>{{ t('onboarding.situation2.remember1') }}</li>
            <li>{{ t('onboarding.situation2.remember2') }}</li>
            <li>{{ t('onboarding.situation2.remember3') }}</li>
            <li>{{ t('onboarding.situation2.remember4') }}</li>
          </ul>
        </div>
      </div>

      <button class="start-button" @click="handleStartSituation">
        {{ t('onboarding.situation2.startButton') }}
      </button>
    </div>
  </div>
</template>

<script setup lang="ts">
const router = useRouter()
const { condition, isCombined, getCurrentInfoLevel } = useExperimentCondition()
const { startSituation } = useExperimentSession()
const { t } = useI18n()
const { trackPageEnter, trackPageExit, trackSituationStart, trackButtonClick } = usePupilTracking()

if (!condition.value) {
  router.push('/')
}

const pageEnterTime = ref(0)

onMounted(() => {
  pageEnterTime.value = Date.now()
  trackPageEnter('onboarding_situation_2')
})

onUnmounted(() => {
  const dwellTime = Date.now() - pageEnterTime.value
  trackPageExit('onboarding_situation_2', dwellTime)
})

const departureCity = computed(() => {
  return condition.value?.culture === 'iranian' ? t('cities.tehran') : t('cities.baghdad')
})

const bookingType = computed(() => {
  return isCombined.value 
    ? (condition.value?.culture === 'iranian' ? 'یک بسته سفر' : 'a travel package')
    : (condition.value?.culture === 'iranian' ? 'یک پرواز و هتل' : 'a flight and hotel')
})

const infoLevelDescription = computed(() => {
  const level = getCurrentInfoLevel()
  return level === 'high' ? t('onboarding.situation2.infoHigh') : t('onboarding.situation2.infoLow')
})

const infoChangeDescription = computed(() => {
  if (!condition.value) return ''
  
  const firstLevel = condition.value.infoLevelOrder[0]
  const secondLevel = condition.value.infoLevelOrder[1]
  
  if (firstLevel === 'low' && secondLevel === 'high') {
    return t('onboarding.situation2.moreDetailed')
  } else {
    return t('onboarding.situation2.moreSimplified')
  }
})

const handleStartSituation = () => {
  trackSituationStart(2)
  trackButtonClick('start_situation_2', 'begin_task', {
    info_level: getCurrentInfoLevel(),
    decision_stages: condition.value?.decisionStages,
    info_level_transition: `${condition.value?.infoLevelOrder[0]}_to_${condition.value?.infoLevelOrder[1]}`
  })
  startSituation(2)
  router.push('/booking')
}
</script>

<style scoped>
.onboarding-container {
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  padding: 2rem;
}

.onboarding-card {
  background: white;
  border-radius: 1rem;
  padding: 3rem;
  max-width: 700px;
  width: 100%;
  box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3);
}

.situation-badge {
  display: inline-block;
  padding: 0.5rem 1rem;
  background: linear-gradient(135deg, #48bb78 0%, #38a169 100%);
  color: white;
  border-radius: 2rem;
  font-size: 0.875rem;
  font-weight: 600;
  margin-bottom: 1.5rem;
}

.title {
  font-size: 2rem;
  font-weight: 700;
  color: #2d3748;
  margin-bottom: 2rem;
}

.instructions {
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
  margin-bottom: 2rem;
}

.intro {
  font-size: 1.125rem;
  color: #4a5568;
  line-height: 1.6;
}

.task-description,
.process-description {
  padding: 1.5rem;
  background: #f7fafc;
  border-radius: 0.5rem;
}

.task-description h2,
.process-description h2 {
  font-size: 1.125rem;
  font-weight: 600;
  color: #2d3748;
  margin-bottom: 0.75rem;
}

.task-description p,
.process-description p {
  color: #4a5568;
  line-height: 1.6;
}

.info-note {
  display: flex;
  align-items: flex-start;
  gap: 1rem;
  padding: 1rem;
  background: #edf2f7;
  border-left: 4px solid #667eea;
  border-radius: 0.5rem;
}

.note-icon {
  font-size: 1.5rem;
}

.info-note p {
  color: #2d3748;
  margin: 0;
  flex: 1;
}

.whats-different {
  padding: 1.5rem;
  background: #ebf8ff;
  border-left: 4px solid #4299e1;
  border-radius: 0.5rem;
}

.whats-different h3 {
  font-size: 1rem;
  font-weight: 600;
  color: #2c5282;
  margin-bottom: 0.75rem;
}

.whats-different p {
  color: #2d3748;
  line-height: 1.6;
  margin: 0;
}

.important-notes {
  padding: 1.5rem;
  background: #fffaf0;
  border: 1px solid #fbd38d;
  border-radius: 0.5rem;
}

.important-notes h3 {
  font-size: 1rem;
  font-weight: 600;
  color: #744210;
  margin-bottom: 0.75rem;
}

.important-notes ul {
  list-style-type: none;
  padding: 0;
  margin: 0;
}

.important-notes li {
  color: #975a16;
  padding-left: 1.5rem;
  position: relative;
  margin-bottom: 0.5rem;
}

.important-notes li:before {
  content: "→";
  position: absolute;
  left: 0;
  font-weight: bold;
}

.start-button {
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

.start-button:hover {
  transform: translateY(-2px);
  box-shadow: 0 10px 20px rgba(102, 126, 234, 0.4);
}

.start-button:active {
  transform: translateY(0);
}
</style>

