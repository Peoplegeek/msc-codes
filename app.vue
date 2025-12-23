<template>
  <div :dir="direction" :lang="locale">
    <NuxtPage />
  </div>
</template>

<script setup lang="ts">
const { locale, isRtl } = useI18n()
const direction = computed(() => isRtl.value ? 'rtl' : 'ltr')

useHead({
  htmlAttrs: {
    dir: direction,
    lang: locale
  }
})

// Initialize pupil tracking
usePupil()
</script>

