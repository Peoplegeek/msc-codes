import arTranslations from '~/lang/ar.json'
import faTranslations from '~/lang/fa.json'

type TranslationKeys = typeof arTranslations
type NestedKeyOf<ObjectType extends object> = {
  [Key in keyof ObjectType & (string | number)]: ObjectType[Key] extends object
    ? `${Key}` | `${Key}.${NestedKeyOf<ObjectType[Key]>}`
    : `${Key}`
}[keyof ObjectType & (string | number)]

export function useI18n() {
  const { condition } = useExperimentCondition()
  
  const locale = computed(() => {
    return condition.value?.culture === 'iranian' ? 'fa' : 'ar'
  })

  const isRtl = computed(() => ['fa', 'ar'].includes(locale.value))

  const translations = computed(() => {
    return locale.value === 'fa' ? faTranslations : arTranslations
  })

  const t = (key: NestedKeyOf<TranslationKeys>, params?: Record<string, string>): string => {
    const keys = key.split('.')
    let value: any = translations.value

    for (const k of keys) {
      if (value && typeof value === 'object' && k in value) {
        value = value[k]
      } else {
        return key
      }
    }

    if (typeof value !== 'string') {
      return key
    }

    if (params) {
      return Object.entries(params).reduce((str, [paramKey, paramValue]) => {
        return str.replace(new RegExp(`\\{${paramKey}\\}`, 'g'), paramValue)
      }, value)
    }

    return value
  }

  return {
    locale,
    isRtl,
    t
  }
}

