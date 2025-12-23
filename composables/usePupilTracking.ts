import type { Culture, DecisionStages, InformationLevel } from '~/types/experiment.types'

interface BaseEventData {
  participant_id: string | undefined
  culture: Culture | undefined
  decision_stages: DecisionStages | undefined
  situation_number: number | undefined
  info_level: InformationLevel | undefined
  path: string
  timestamp_ms: number
}

interface ElementInteractionData extends BaseEventData {
  element_type: 'flight_card' | 'hotel_card' | 'package_card' | 'button' | 'info_modal'
  element_id?: string
  element_label?: string
  action: 'click' | 'hover' | 'focus' | 'open' | 'close'
  interaction_duration_ms?: number
}

interface SelectionEventData extends BaseEventData {
  item_id: string
  item_type: 'flight' | 'hotel' | 'package'
  item_name: string
  item_price: number
  selection_changed: boolean
  previous_selection_id?: string
}

interface NavigationEventData extends BaseEventData {
  from_page: string
  to_page: string
  navigation_type: 'forward' | 'back' | 'direct'
}

export const usePupilTracking = () => {
  const route = useRoute()
  const { session } = useExperimentSession()
  const { condition, getCurrentInfoLevel } = useExperimentCondition()

  const getBaseData = (): BaseEventData => {
    return {
      participant_id: session.value?.participantId,
      culture: session.value?.culture,
      decision_stages: condition.value?.decisionStages,
      situation_number: condition.value?.currentSituation,
      info_level: getCurrentInfoLevel(),
      path: route.path,
      timestamp_ms: Date.now()
    }
  }

  const sendEvent = async (label: string, data: Record<string, unknown>) => {
    try {
      await $fetch('/api/pupil/event', {
        method: 'POST',
        body: { label, data }
      })
    } catch (e) {
      console.error(`Failed to send Pupil event [${label}]:`, e)
    }
  }

  return {
    trackPageEnter: async (pageName: string) => {
      const data = {
        ...getBaseData(),
        page_name: pageName,
        page_enter_time: Date.now()
      }
      await sendEvent('page_enter', data)
    },

    trackPageExit: async (pageName: string, dwellTimeMs: number) => {
      const data = {
        ...getBaseData(),
        page_name: pageName,
        page_exit_time: Date.now(),
        dwell_time_ms: dwellTimeMs
      }
      await sendEvent('page_exit', data)
    },

    trackCultureSelection: async (selectedCulture: Culture) => {
      const data = {
        ...getBaseData(),
        selected_culture: selectedCulture
      }
      await sendEvent('culture_selected', data)
    },

    trackDecisionStagesSelection: async (selectedStages: DecisionStages) => {
      const data = {
        ...getBaseData(),
        selected_decision_stages: selectedStages
      }
      await sendEvent('decision_stages_selected', data)
    },

    trackExperimentInitialize: async () => {
      const data = {
        ...getBaseData(),
        experiment_started: true,
        info_level_order: condition.value?.infoLevelOrder
      }
      await sendEvent('experiment_initialize', data)
    },

    trackSituationStart: async (situationNumber: number) => {
      const data = {
        ...getBaseData(),
        situation_number: situationNumber,
        situation_start_time: Date.now()
      }
      await sendEvent('situation_start', data)
    },

    trackSituationEnd: async (situationNumber: number, durationMs: number) => {
      const data = {
        ...getBaseData(),
        situation_number: situationNumber,
        situation_end_time: Date.now(),
        situation_duration_ms: durationMs
      }
      await sendEvent('situation_end', data)
    },

    trackCardView: async (cardType: 'flight' | 'hotel' | 'package', cardId: string, cardData: Record<string, unknown>) => {
      const data = {
        ...getBaseData(),
        card_type: cardType,
        card_id: cardId,
        card_visible: true,
        ...cardData
      }
      await sendEvent('card_view', data)
    },

    trackCardClick: async (cardType: 'flight' | 'hotel' | 'package', cardId: string, cardData: Record<string, unknown>) => {
      const data = {
        ...getBaseData(),
        card_type: cardType,
        card_id: cardId,
        interaction_type: 'click',
        ...cardData
      }
      await sendEvent('card_click', data)
    },

    trackCardHover: async (cardType: 'flight' | 'hotel' | 'package', cardId: string, hoverDurationMs: number) => {
      const data = {
        ...getBaseData(),
        card_type: cardType,
        card_id: cardId,
        interaction_type: 'hover',
        hover_duration_ms: hoverDurationMs
      }
      await sendEvent('card_hover', data)
    },

    trackSelection: async (
      itemType: 'flight' | 'hotel' | 'package',
      itemId: string,
      itemData: Record<string, unknown>,
      previousSelectionId?: string
    ) => {
      const data = {
        ...getBaseData(),
        item_type: itemType,
        item_id: itemId,
        selection_changed: !!previousSelectionId,
        previous_selection_id: previousSelectionId,
        ...itemData
      }
      await sendEvent('selection_made', data)
    },

    trackConfirmation: async (confirmationType: 'package' | 'flight_then_hotel', totalPrice: number, selections: Record<string, unknown>) => {
      const data = {
        ...getBaseData(),
        confirmation_type: confirmationType,
        total_price: totalPrice,
        confirmed_at: Date.now(),
        ...selections
      }
      await sendEvent('booking_confirmed', data)
    },

    trackInfoModalOpen: async (modalFor: 'flight' | 'hotel' | 'package', itemId: string) => {
      const data = {
        ...getBaseData(),
        modal_for: modalFor,
        item_id: itemId,
        modal_opened_at: Date.now()
      }
      await sendEvent('info_modal_open', data)
    },

    trackInfoModalClose: async (modalFor: 'flight' | 'hotel' | 'package', itemId: string, viewDurationMs: number) => {
      const data = {
        ...getBaseData(),
        modal_for: modalFor,
        item_id: itemId,
        modal_closed_at: Date.now(),
        view_duration_ms: viewDurationMs
      }
      await sendEvent('info_modal_close', data)
    },

    trackStepTransition: async (fromStep: string, toStep: string) => {
      const data = {
        ...getBaseData(),
        from_step: fromStep,
        to_step: toStep,
        transition_at: Date.now()
      }
      await sendEvent('step_transition', data)
    },

    trackBackNavigation: async (fromStep: string, toStep: string) => {
      const data = {
        ...getBaseData(),
        from_step: fromStep,
        to_step: toStep,
        navigation_type: 'back',
        navigated_at: Date.now()
      }
      await sendEvent('back_navigation', data)
    },

    trackButtonClick: async (buttonLabel: string, buttonAction: string, context: Record<string, unknown> = {}) => {
      const data = {
        ...getBaseData(),
        button_label: buttonLabel,
        button_action: buttonAction,
        clicked_at: Date.now(),
        ...context
      }
      await sendEvent('button_click', data)
    },

    trackReadingBehavior: async (section: string, dwellTimeMs: number, context: Record<string, unknown> = {}) => {
      const data = {
        ...getBaseData(),
        section_name: section,
        dwell_time_ms: dwellTimeMs,
        ...context
      }
      await sendEvent('section_read', data)
    }
  }
}

