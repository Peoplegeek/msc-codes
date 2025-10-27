import type { ExperimentalCondition, InfoLevel, DecisionStages, Culture } from '~/types/experiment.types'

export const useExperimentCondition = () => {
  const condition = useState<ExperimentalCondition | null>('experimentCondition', () => null)

  const randomizeInfoLevelOrder = (): [InfoLevel, InfoLevel] => {
    return Math.random() < 0.5 ? ['high', 'low'] : ['low', 'high']
  }

  const initializeCondition = (culture: Culture, decisionStages: DecisionStages) => {
    condition.value = {
      culture,
      decisionStages,
      infoLevelOrder: randomizeInfoLevelOrder(),
      currentSituation: 1
    }
    return condition.value
  }

  const getCurrentInfoLevel = (): InfoLevel | null => {
    if (!condition.value) return null
    const index = condition.value.currentSituation - 1
    return condition.value.infoLevelOrder[index]
  }

  const moveToNextSituation = () => {
    if (condition.value && condition.value.currentSituation === 1) {
      condition.value.currentSituation = 2
    }
  }

  const getCondition = () => condition.value

  const isHighInfo = computed(() => getCurrentInfoLevel() === 'high')
  const isLowInfo = computed(() => getCurrentInfoLevel() === 'low')
  const isCombined = computed(() => condition.value?.decisionStages === 'combined')
  const isSequential = computed(() => condition.value?.decisionStages === 'sequential')
  const isSituation1 = computed(() => condition.value?.currentSituation === 1)
  const isSituation2 = computed(() => condition.value?.currentSituation === 2)

  return {
    condition: readonly(condition),
    initializeCondition,
    getCurrentInfoLevel,
    moveToNextSituation,
    getCondition,
    isHighInfo,
    isLowInfo,
    isCombined,
    isSequential,
    isSituation1,
    isSituation2
  }
}
