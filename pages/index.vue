<template>
  <div class="experiment-container">
    <div class="welcome-card">
      <h1 class="title">Travel Booking Experiment</h1>
      
      <div v-if="!isConfigured" class="configuration-form">
        <p class="description">Configure participant settings:</p>
        
        <div class="form-group">
          <label>Participant Culture:</label>
          <div class="button-group">
            <button 
              :class="['option-button', { active: selectedCulture === 'iranian' }]"
              @click="handleCultureSelect('iranian')"
            >
              🇮🇷 Iranian
            </button>
            <button 
              :class="['option-button', { active: selectedCulture === 'iraqi' }]"
              @click="handleCultureSelect('iraqi')"
            >
              🇮🇶 Iraqi
            </button>
          </div>
        </div>

        <div class="form-group">
          <label>Decision Process:</label>
          <div class="button-group">
            <button 
              :class="['option-button', { active: selectedStages === 'combined' }]"
              @click="handleStagesSelect('combined')"
            >
              Combined (Single Page)
            </button>
            <button 
              :class="['option-button', { active: selectedStages === 'sequential' }]"
              @click="handleStagesSelect('sequential')"
            >
              Sequential (Two Steps)
            </button>
          </div>
        </div>

        <button 
          class="start-button" 
          :disabled="!selectedCulture || !selectedStages"
          @click="handleStartExperiment"
        >
          Initialize Experiment
        </button>

        <div class="url-config">
          <p class="url-info">Or use URL parameters:</p>
          <code>?culture=iranian&stages=combined</code>
          <p class="url-note">
            Stages: <code>combined</code> or <code>sequential</code><br>
            Culture: <code>iranian</code> or <code>iraqi</code>
          </p>
        </div>
      </div>

      <div v-else class="ready-message">
        <div class="success-icon">✓</div>
        <h2>Experiment Configured</h2>
        <div class="config-display">
          <p><strong>Culture:</strong> {{ cultureLabel }}</p>
          <p><strong>Decision Process:</strong> {{ stagesLabel }}</p>
          <p><strong>Information Order:</strong> {{ infoOrderLabel }}</p>
        </div>
        <button class="continue-button" @click="goToOnboarding">
          Continue to Onboarding
        </button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import type { Culture, DecisionStages } from '~/types/experiment.types'

const router = useRouter()
const route = useRoute()
const { initializeCondition, condition } = useExperimentCondition()
const { startSession } = useExperimentSession()
const { trackPageEnter, trackPageExit, trackCultureSelection, trackDecisionStagesSelection, trackExperimentInitialize, trackButtonClick } = usePupilTracking()

const selectedCulture = ref<Culture | null>(null)
const selectedStages = ref<DecisionStages | null>(null)
const isConfigured = ref(false)

const pageEnterTime = ref(0)

onMounted(() => {
  pageEnterTime.value = Date.now()
  trackPageEnter('index_configuration')

  const cultureParam = route.query.culture as string
  const stagesParam = route.query.stages as string

  if (cultureParam && stagesParam) {
    if ((cultureParam === 'iranian' || cultureParam === 'iraqi') &&
        (stagesParam === 'combined' || stagesParam === 'sequential')) {
      selectedCulture.value = cultureParam as Culture
      selectedStages.value = stagesParam as DecisionStages
      startExperiment()
    }
  }
})

onUnmounted(() => {
  const dwellTime = Date.now() - pageEnterTime.value
  trackPageExit('index_configuration', dwellTime)
})

const startExperiment = () => {
  if (selectedCulture.value && selectedStages.value) {
    initializeCondition(selectedCulture.value, selectedStages.value)
    startSession()
    trackExperimentInitialize()
    isConfigured.value = true
  }
}

const goToOnboarding = () => {
  trackButtonClick('continue_to_onboarding', 'navigate', {
    culture: selectedCulture.value,
    decision_stages: selectedStages.value
  })
  router.push('/onboarding/situation-1')
}

const cultureLabel = computed(() => {
  return selectedCulture.value === 'iranian' ? '🇮🇷 Iranian' : '🇮🇶 Iraqi'
})

const stagesLabel = computed(() => {
  return selectedStages.value === 'combined' ? 'Combined (Single Page)' : 'Sequential (Two Steps)'
})

const infoOrderLabel = computed(() => {
  if (!condition.value) return ''
  return condition.value.infoLevelOrder.map(level => 
    level === 'high' ? 'High Info' : 'Low Info'
  ).join(' → ')
})

const handleCultureSelect = (culture: Culture) => {
  selectedCulture.value = culture
  trackCultureSelection(culture)
}

const handleStagesSelect = (stages: DecisionStages) => {
  selectedStages.value = stages
  trackDecisionStagesSelection(stages)
}

const handleStartExperiment = () => {
  trackButtonClick('initialize_experiment', 'start_experiment', {
    culture: selectedCulture.value,
    decision_stages: selectedStages.value
  })
  startExperiment()
}
</script>

<style scoped>
.experiment-container {
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  padding: 2rem;
}

.welcome-card {
  background: white;
  border-radius: 1rem;
  padding: 3rem;
  max-width: 600px;
  width: 100%;
  box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3);
}

.title {
  font-size: 2rem;
  font-weight: 700;
  color: #2d3748;
  margin-bottom: 2rem;
  text-align: center;
}

.description {
  text-align: center;
  color: #4a5568;
  margin-bottom: 2rem;
  font-size: 1.125rem;
}

.configuration-form {
  display: flex;
  flex-direction: column;
  gap: 2rem;
}

.form-group label {
  display: block;
  font-weight: 600;
  color: #2d3748;
  margin-bottom: 1rem;
  font-size: 1.125rem;
}

.button-group {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 1rem;
}

.option-button {
  padding: 1rem;
  font-size: 1rem;
  font-weight: 600;
  background: #f7fafc;
  color: #4a5568;
  border: 2px solid #e2e8f0;
  border-radius: 0.5rem;
  cursor: pointer;
  transition: all 0.2s;
}

.option-button:hover {
  background: #edf2f7;
  border-color: #cbd5e0;
}

.option-button.active {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  border-color: #667eea;
}

.start-button {
  padding: 1.25rem;
  font-size: 1.125rem;
  font-weight: 600;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  border: none;
  border-radius: 0.5rem;
  cursor: pointer;
  transition: all 0.2s;
  margin-top: 1rem;
}

.start-button:hover:not(:disabled) {
  transform: translateY(-2px);
  box-shadow: 0 10px 20px rgba(102, 126, 234, 0.4);
}

.start-button:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

.url-config {
  margin-top: 2rem;
  padding-top: 2rem;
  border-top: 1px solid #e2e8f0;
  text-align: center;
}

.url-info {
  font-size: 0.875rem;
  color: #718096;
  margin-bottom: 0.5rem;
}

.url-config code {
  display: inline-block;
  padding: 0.5rem 1rem;
  background: #edf2f7;
  border-radius: 0.25rem;
  font-size: 0.875rem;
  color: #2d3748;
  margin: 0.5rem 0;
}

.url-note {
  font-size: 0.75rem;
  color: #a0aec0;
  margin-top: 1rem;
  line-height: 1.6;
}

.ready-message {
  text-align: center;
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

.ready-message h2 {
  font-size: 1.5rem;
  font-weight: 700;
  color: #2d3748;
  margin-bottom: 2rem;
}

.config-display {
  background: #f7fafc;
  padding: 1.5rem;
  border-radius: 0.5rem;
  margin-bottom: 2rem;
  text-align: left;
}

.config-display p {
  margin-bottom: 0.75rem;
  color: #4a5568;
  font-size: 1rem;
}

.config-display strong {
  color: #2d3748;
}

.continue-button {
  padding: 1.25rem 3rem;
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
</style>
