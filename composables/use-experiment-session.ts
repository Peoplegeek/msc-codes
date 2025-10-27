import type { ExperimentSession, SituationSession, SituationNumber } from '~/types/experiment.types'

export const useExperimentSession = () => {
  const session = useState<ExperimentSession | null>('experimentSession', () => null)

  const startSession = () => {
    const { condition } = useExperimentCondition()
    
    if (!condition.value) {
      throw new Error('No experimental condition initialized')
    }

    session.value = {
      participantId: `P-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
      culture: condition.value.culture,
      decisionStages: condition.value.decisionStages,
      situation1: null,
      situation2: null
    }

    return session.value
  }

  const startSituation = (situationNumber: SituationNumber) => {
    if (!session.value) {
      throw new Error('No session started')
    }

    const { getCurrentInfoLevel } = useExperimentCondition()
    const infoLevel = getCurrentInfoLevel()

    if (!infoLevel) {
      throw new Error('No info level available')
    }

    const situationSession: SituationSession = {
      situationNumber,
      infoLevel,
      startTime: new Date(),
      selections: {}
    }

    if (situationNumber === 1) {
      session.value.situation1 = situationSession
    } else {
      session.value.situation2 = situationSession
    }

    return situationSession
  }

  const getCurrentSituation = (): SituationSession | null => {
    const { isSituation1 } = useExperimentCondition()
    if (!session.value) return null
    return isSituation1.value ? session.value.situation1 : session.value.situation2
  }

  const selectFlight = (flightId: string) => {
    const currentSituation = getCurrentSituation()
    if (currentSituation) {
      currentSituation.selections.flightId = flightId
    }
  }

  const selectHotel = (hotelId: string) => {
    const currentSituation = getCurrentSituation()
    if (currentSituation) {
      currentSituation.selections.hotelId = hotelId
    }
  }

  const selectPackage = (packageId: string) => {
    const currentSituation = getCurrentSituation()
    if (currentSituation) {
      currentSituation.selections.packageId = packageId
    }
  }

  const endSituation = () => {
    const currentSituation = getCurrentSituation()
    if (currentSituation) {
      currentSituation.endTime = new Date()
    }
    return currentSituation
  }

  const endSession = () => {
    if (session.value) {
      session.value.completedAt = new Date()
    }
    return session.value
  }

  const getSituationDuration = (situationNumber: SituationNumber): number => {
    if (!session.value) return 0
    
    const situation = situationNumber === 1 ? session.value.situation1 : session.value.situation2
    if (!situation?.startTime) return 0
    
    const endTime = situation.endTime || new Date()
    return Math.floor((endTime.getTime() - situation.startTime.getTime()) / 1000)
  }

  const isSituationComplete = computed(() => {
    const currentSituation = getCurrentSituation()
    if (!currentSituation) return false
    
    const { isCombined } = useExperimentCondition()
    
    if (isCombined.value) {
      return !!currentSituation.selections.packageId
    } else {
      return !!(currentSituation.selections.flightId && currentSituation.selections.hotelId)
    }
  })

  const isSituation1Complete = computed(() => {
    return !!(session.value?.situation1?.endTime)
  })

  const isSituation2Complete = computed(() => {
    return !!(session.value?.situation2?.endTime)
  })

  return {
    session: readonly(session),
    startSession,
    startSituation,
    getCurrentSituation,
    selectFlight,
    selectHotel,
    selectPackage,
    endSituation,
    endSession,
    getSituationDuration,
    isSituationComplete,
    isSituation1Complete,
    isSituation2Complete
  }
}
