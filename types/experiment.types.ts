export type InfoLevel = 'high' | 'low'
export type DecisionStages = 'combined' | 'sequential'
export type Culture = 'iranian' | 'iraqi'
export type SituationNumber = 1 | 2

export interface ExperimentalCondition {
  culture: Culture
  decisionStages: DecisionStages
  infoLevelOrder: [InfoLevel, InfoLevel]
  currentSituation: SituationNumber
}

export interface Participant {
  id: string
  culture: Culture
  decisionStages: DecisionStages
  infoLevelOrder: [InfoLevel, InfoLevel]
  assignedAt: Date
  situation1CompletedAt?: Date
  situation2CompletedAt?: Date
}

export interface SituationSession {
  situationNumber: SituationNumber
  infoLevel: InfoLevel
  startTime: Date
  endTime?: Date
  selections: {
    flightId?: string
    hotelId?: string
    packageId?: string
  }
}

export interface ExperimentSession {
  participantId: string
  culture: Culture
  decisionStages: DecisionStages
  situation1: SituationSession | null
  situation2: SituationSession | null
  completedAt?: Date
}
