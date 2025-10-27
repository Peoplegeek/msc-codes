/**
 * Shared component types
 * Common interfaces used across multiple components
 */

import type { TrackingFlightDataWithZone } from './flight-tracking.types'

// ============================================================================
// COMMON UI STATE PATTERNS
// ============================================================================

export interface BaseUIState {
  isRTL: boolean
  textAlign: 'left' | 'right'
}

export interface BaseComponentState extends BaseUIState {
  isLoading?: boolean
  hasError?: boolean
  isMapReady?: boolean
}

export interface BaseComponentComposition {
  componentState: ComputedRef<BaseComponentState>
  isRTL: ComputedRef<boolean>
  textAlign: ComputedRef<'left' | 'right'>
}

// ============================================================================
// COMMON DATA STRUCTURES
// ============================================================================

export interface MetricItem {
  key: string
  value: string
  className?: string
}

export interface DetailItem {
  label: string
  value: string | number
}

export interface SummaryItem {
  key: string
  value: string
  className?: string
}

export interface AirportInfo {
  title: string
  subtitle: string
  helper: string
}

// ============================================================================
// COMPONENT PROPS
// ============================================================================

export interface LoadingStateProps {
  message?: string
  language?: string
}

export interface SectionHeaderProps {
  title: string
}

export interface FlightInfoRouteProps {
  origin: AirportInfo
  destination: AirportInfo
  isRTL: boolean
}

export interface MetricsItemProps {
  label: string
  value: string | number
  unit?: string
  icon?: string
  cardClass?: string
  valueClass?: string
}

export interface StatusIndicatorProps {
  text: string
  status: 'active' | 'inactive' | 'warning' | 'error' | 'success' | 'unknown'
  subtitle?: string
  indicatorClass?: string
}

export interface NoDataStateProps {
  icon: string
  title: string
  description: string
}

export interface ErrorStateProps {
  icon?: string
  title?: string
  message?: string
  language?: string
  showRetry?: boolean
  isRetrying?: boolean
  errorKey?: import('~/types/api.types').ErrorMessageKey
}

export interface HeaderProps {
  language: string
}

export interface DropdownItem {
  label: string
  href?: string
  onClick?: () => void
}

export interface HeaderDropdownProps {
  label: string
  items: DropdownItem[]
  isRtl?: boolean
}

// ============================================================================
// COMMON COMPOSITION PATTERNS
// ============================================================================

export interface LiveDataComposition {
  hasLiveData: ComputedRef<boolean>
  shouldShowLiveData: ComputedRef<boolean>
  lastUpdatedText: ComputedRef<string | null>
}

// ============================================================================
// BOTTOM SHEET TYPES
// ============================================================================

export interface BottomSheetState {
  isExpanded: boolean
  isCollapsed: boolean
  isMobile: boolean
  canInteract: boolean
}

export interface BottomSheetActions {
  expand: () => void
  collapse: () => void
  toggle: () => void
  handleTouchStart: (event: TouchEvent) => void
  handleTouchMove: (event: TouchEvent) => void
  handleTouchEnd: (event: TouchEvent) => void
}

// ============================================================================
// MAP VIEW TYPES
// ============================================================================

export interface MapViewProps {
  language: string
  flightData?: TrackingFlightDataWithZone | null
}

export interface MapViewState extends BaseComponentState {
  hasError: boolean
  isMapReady: boolean
}

export interface MapViewComposition extends BaseComponentComposition {
  mapState: ComputedRef<import('./map.types').MapViewState | null>
  hasError: ComputedRef<boolean>
  isMapReady: ComputedRef<boolean>
  scheduleData: ComputedRef<{ arrival: { scheduled: string } } | null>
  isFlightActive: ComputedRef<boolean>
  flightData: ComputedRef<TrackingFlightDataWithZone | null | undefined>
  liveData: ComputedRef<import('./flight-tracking.types').LiveFlightData | null>
  route: ComputedRef<import('./flight-tracking.types').TrackingFlightDataWithZone['route'] | null>
  schedule: ComputedRef<import('./flight-tracking.types').FlightSchedule | null>
  initializeMapView: (mapContainer: HTMLElement | null) => Promise<void>
  handleRetryMap: (mapContainer: HTMLElement | null) => Promise<void>
  updateAircraftWhenDataChanges: () => Promise<void>
  displayRouteWhenDataChanges: () => Promise<void>
  destroyMap: () => void
  $t: TranslationHelper
}

export interface TranslationHelper {
  (key: string, fallback: string): string
}

// ============================================================================
// FLIGHT PAGE TYPES
// ============================================================================

export interface FlightPageRouteParams {
  env: string
  language: string
  airlineSlug: string
  flightNumber: string
}

export interface FlightPageUIState extends BaseUIState {
  shouldShowLoading: boolean
}

export interface FlightPageComposition {
  currentFlightData: ComputedRef<TrackingFlightDataWithZone | null>
  currentFlightStatus: ComputedRef<import('./flight-tracking.types').FlightStatus>
  shouldShowLoading: ComputedRef<boolean>
  isRTL: ComputedRef<boolean>
  textAlign: ComputedRef<'left' | 'right'>
  routeParams: ComputedRef<FlightPageRouteParams>
}

// ============================================================================
// TOAST TYPES
// ============================================================================

export type ToastType = 'success' | 'error' | 'warning' | 'info'

export interface Toast {
  id: string
  message: string
  type: ToastType
  duration?: number
}

export interface ToastOptions {
  message: string
  type?: ToastType
  duration?: number
}

export interface ToastComposition {
  toasts: Ref<Toast[]>
  showToast: (options: ToastOptions) => void
  removeToast: (id: string) => void
}

// ============================================================================
// INSTAGRAM SHARING TYPES
// ============================================================================

export interface InstagramShareOptions {
  /** The URL to share */
  url?: string
  /** Custom image data URL */
  imageDataUrl?: string
  /** Whether to capture the map automatically */
  captureMap?: boolean
  /** Share title */
  title?: string
  /** Share description */
  description?: string
}

export interface InstagramShareResult {
  success: boolean
  method?: 'native' | 'url-scheme' | 'web-share' | 'fallback'
  error?: string
}

export interface InstagramSharingComposition {
  isSharing: Readonly<Ref<boolean>>
  captureError: Readonly<Ref<string | null>>
  shareToInstagram: (options?: InstagramShareOptions) => Promise<InstagramShareResult>
  shareCurrentFlight: () => Promise<InstagramShareResult>
  captureMapImage: () => Promise<string | null>
  isInstagramAvailable: () => boolean
  getShareUrl: (customUrl?: string) => Promise<string>
}

// ============================================================================
// INSTAGRAM SHARE MODAL TYPES
// ============================================================================

export interface InstagramShareModalProps {
  language: string
  isOpen: boolean
}

export interface InstagramShareModalState {
  isOpen: boolean
  isPreparingContent: boolean
  isContentReady: boolean
  shareUrl: string | null
  imageDataUrl: string | null
  error: string | null
}

export interface InstagramShareModalComposition {
  modalState: ComputedRef<InstagramShareModalState>
  closeModal: () => void
  prepareContent: () => Promise<void>
}

