<template>
  <ClientOnly>
    <div class="combined-booking">
      <div class="info-banner">
      <p>{{ t('booking.packageDescription') }}</p>
    </div>

    <div class="packages-grid">
      <PackageCard
        v-for="pkg in packages"
        :key="pkg.id"
        :travel-package="pkg"
        :info-level="infoLevel"
        :selected="selectedPackage?.id === pkg.id"
        @select="selectPackage(pkg)"
      />
    </div>

    <div v-if="selectedPackage" class="action-bar">
      <button class="confirm-button" @click="confirmSelection">
        {{ t('booking.confirmBooking') }}
        </button>
      </div>
    </div>
  </ClientOnly>
</template>

<script setup lang="ts">
import type { TravelPackage } from '~/types/travel.types'
import type { InformationLevel } from '~/types/experiment.types'

const router = useRouter()
const { isHighInfo, isSituation1 } = useExperimentCondition()
const { session, selectPackage: savePackageSelection, endSituation, getSituationDuration } = useExperimentSession()
const { generatePackages } = useTravelPackages()
const { t } = useI18n()
const { trackSelection, trackConfirmation, trackSituationEnd } = usePupilTracking()

const infoLevel = computed<InformationLevel>(() => isHighInfo.value ? 'high' : 'low')
const packages = computed(() => 
  session.value ? generatePackages(session.value.culture) : []
)

const selectedPackage = ref<TravelPackage | null>(null)
const previousSelectedId = ref<string | null>(null)

const selectPackage = (pkg: TravelPackage) => {
  previousSelectedId.value = selectedPackage.value?.id || null
  selectedPackage.value = pkg

  trackSelection(
    'package',
    pkg.id,
    {
      package_name: `${pkg.flight.airline} + ${pkg.hotel.name}`,
      flight_id: pkg.flight.id,
      hotel_id: pkg.hotel.id,
      final_price: pkg.finalPrice,
      has_discount: pkg.hasDiscount,
      airline: pkg.flight.airline,
      hotel_name: pkg.hotel.name,
      flight_price: pkg.flight.price,
      hotel_price: pkg.hotel.price
    },
    previousSelectedId.value || undefined
  )
}

const confirmSelection = async () => {
  if (selectedPackage.value) {
    const situationNum = isSituation1.value ? 1 : 2
    const situationDuration = getSituationDuration(situationNum)

    await trackConfirmation(
      'package',
      selectedPackage.value.finalPrice,
      {
        package_id: selectedPackage.value.id,
        flight_id: selectedPackage.value.flight.id,
        hotel_id: selectedPackage.value.hotel.id,
        flight_airline: selectedPackage.value.flight.airline,
        hotel_name: selectedPackage.value.hotel.name,
        has_discount: selectedPackage.value.hasDiscount,
        flight_price: selectedPackage.value.flight.price,
        hotel_price: selectedPackage.value.hotel.price
      }
    )

    await trackSituationEnd(situationNum, situationDuration * 1000)

    savePackageSelection(selectedPackage.value.id)
    endSituation()
    
    await nextTick()
    
    if (isSituation1.value) {
      await router.push('/thank-you-intermediate')
    } else {
      await router.push('/completion')
    }
  }
}
</script>

<style scoped>
.combined-booking {
  padding-bottom: 5rem;
}

.info-banner {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  padding: 1rem;
  border-radius: 0.5rem;
  text-align: center;
  margin-bottom: 2rem;
  font-size: 1.125rem;
  font-weight: 600;
}

.packages-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(350px, 1fr));
  gap: 1.5rem;
}

.action-bar {
  position: fixed;
  bottom: 0;
  left: 0;
  right: 0;
  background: white;
  border-top: 1px solid #e2e8f0;
  padding: 1rem 2rem;
  display: flex;
  justify-content: center;
  box-shadow: 0 -4px 6px rgba(0, 0, 0, 0.1);
  z-index: 100;
}

.confirm-button {
  padding: 1rem 3rem;
  font-size: 1.125rem;
  font-weight: 600;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  border: none;
  border-radius: 0.5rem;
  cursor: pointer;
  transition: transform 0.2s, box-shadow 0.2s;
}

.confirm-button:hover {
  transform: translateY(-2px);
  box-shadow: 0 10px 20px rgba(102, 126, 234, 0.4);
}

.confirm-button:active {
  transform: translateY(0);
}
</style>

