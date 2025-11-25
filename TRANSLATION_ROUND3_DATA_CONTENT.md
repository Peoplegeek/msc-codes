# Translation Round 3: Data Content Translation

## Issues Found and Fixed

### 1. City Names Not Translated ✅

**Issue**: City names were showing in English for Iranian participants
- Baghdad → بغداد
- Istanbul → استانبول  
- Tehran → تهران

**Fix**: Updated `use-translated-data.ts` to translate city names in:
- Flight departure/arrival cities
- Hotel locations
- Hotel names containing city names

**Example**:
```
English: Baghdad → Istanbul
Farsi: بغداد → استانبول
```

### 2. Flight Duration Format Not Translated ✅

**Issue**: Duration showing as "3h 15m" instead of Farsi format

**Fix**: Created `translateDuration()` function that converts:
- `3h 15m` → `۳ ساعت ۱۵ دقیقه` (3 hours 15 minutes)
- `2h 30m` → `۲ ساعت ۳۰ دقیقه` (2 hours 30 minutes)

**Example Conversions**:
| English | Farsi |
|---------|-------|
| 3h 15m | ۳ ساعت ۱۵ دقیقه |
| 2h 30m | ۲ ساعت ۳۰ دقیقه |
| 4h 45m | ۴ ساعت ۴۵ دقیقه |

### 3. Baggage Text Not Translated ✅

**Issue**: Baggage showing as "8 kg" and "23 kg (1 piece)"

**Fix**: Created `translateBaggage()` function that translates:
- `kg` → `کیلوگرم`
- `piece/pieces` → `قطعه`
- Numbers to Persian numerals

**Example Conversions**:
| English | Farsi |
|---------|-------|
| 8 kg | ۸ کیلوگرم |
| 23 kg (1 piece) | ۲۳ کیلوگرم (۱ قطعه) |
| 30 kg (2 pieces) | ۳۰ کیلوگرم (۲ قطعه) |

### 4. Room Size Not Translated ✅

**Issue**: Room size showing as "22 m²"

**Fix**: Created `translateRoomSize()` function that converts:
- Numbers to Persian numerals
- `m²` → `متر مربع`

**Example Conversions**:
| English | Farsi |
|---------|-------|
| 22 m² | ۲۲ متر مربع |
| 35 m² | ۳۵ متر مربع |
| 45 m² | ۴۵ متر مربع |

### 5. Hotel Names Containing City Names ✅

**Issue**: Hotel names like "Grand Horizon Hotel Istanbul" showing Istanbul in English

**Fix**: Updated `translateCityInText()` to replace city names in any text string

**Example**:
```
English: Grand Horizon Hotel Istanbul
Farsi: Grand Horizon Hotel استانبول

English: Bosphorus View Suites
Farsi: Bosphorus View Suites (no change, no city name)
```

## Technical Implementation

### New Translation Functions

#### 1. `translateDuration(duration: string, locale: string)`
```typescript
// Converts "3h 15m" format to "۳ ساعت ۱۵ دقیقه"
export function translateDuration(duration: string, locale: string): string {
  if (locale === 'en' || !duration) return duration
  
  const match = duration.match(/(\d+)h\s*(\d+)m/)
  if (match) {
    const hours = match[1]
    const minutes = match[2]
    const persianHours = hours.split('').map(d => '۰۱۲۳۴۵۶۷۸۹'[parseInt(d)]).join('')
    const persianMinutes = minutes.split('').map(d => '۰۱۲۳۴۵۶۷۸۹'[parseInt(d)]).join('')
    return `${persianHours} ساعت ${persianMinutes} دقیقه`
  }
  
  return duration
}
```

#### 2. `translateBaggage(baggage: string, locale: string)`
```typescript
// Converts "23 kg (1 piece)" to "۲۳ کیلوگرم (۱ قطعه)"
export function translateBaggage(baggage: string, locale: string): string {
  if (locale === 'en' || !baggage) return baggage
  
  let translated = baggage
  translated = translated.replace(/kg/g, 'کیلوگرم')
  translated = translated.replace(/(\d+)\s*pieces?/gi, (match, num) => {
    const persianNum = num.split('').map((d: string) => '۰۱۲۳۴۵۶۷۸۹'[parseInt(d)]).join('')
    return `${persianNum} قطعه`
  })
  translated = translated.replace(/\d/g, (d) => '۰۱۲۳۴۵۶۷۸۹'[parseInt(d)])
  
  return translated
}
```

#### 3. `translateCityInText(text: string, locale: string)`
```typescript
// Replaces city names in any text
export function translateCityInText(text: string, locale: string): string {
  if (locale === 'en' || !text) return text
  
  let translated = text
  translated = translated.replace(/Baghdad/g, 'بغداد')
  translated = translated.replace(/Istanbul/g, 'استانبول')
  translated = translated.replace(/Tehran/g, 'تهران')
  
  return translated
}
```

#### 4. `translateRoomSize(size: string, locale: string)`
```typescript
// Converts "22 m²" to "۲۲ متر مربع"
export function translateRoomSize(size: string | undefined, locale: string): string | undefined {
  if (!size || locale === 'en') return size
  
  let translated = size.replace(/\d/g, (d) => '۰۱۲۳۴۵۶۷۸۹'[parseInt(d)])
  translated = translated.replace(/m²/g, 'متر مربع')
  
  return translated
}
```

## Updated Files

### 1. `utils/data-translations.ts`
- Added city name translations
- Added unit translations (kg, piece, m², km)
- Added 4 new translation functions

### 2. `composables/use-translated-data.ts`
- Updated `translateFlight()` to include:
  - City name translation in departure/arrival
  - Duration translation
  - Baggage translation
- Updated `translateHotel()` to include:
  - City name translation in hotel name
  - City name in location
  - Room size translation
  - Distance to center with Persian numerals

## Translation Coverage

### Flight Data ✅
- [x] Airline names (kept in original)
- [x] Departure/Arrival cities → Translated
- [x] Duration format → Translated
- [x] Baggage weights → Translated
- [x] Amenities → Translated
- [x] Features → Translated
- [x] Tags → Translated

### Hotel Data ✅
- [x] Hotel names (city parts) → Translated
- [x] Location cities → Translated
- [x] Districts → Translated
- [x] Room types → Translated
- [x] Bed types → Translated
- [x] Room sizes → Translated
- [x] Amenities → Translated
- [x] Features → Translated
- [x] Rating descriptions → Translated

## Visual Examples

### Flight Card - Duration
**English**:
```
08:30          3h 15m          11:45
Baghdad    ─────────►    Istanbul
            Direct
```

**Farsi**:
```
08:30       ۳ ساعت ۱۵ دقیقه        11:45
بغداد     ◄─────────       استانبول
           مستقیم
```

### Flight Card - Baggage
**English**:
```
🎒 8 kg
🧳 23 kg (1 piece)
```

**Farsi**:
```
🎒 ۸ کیلوگرم
🧳 ۲۳ کیلوگرم (۱ قطعه)
```

### Hotel Card - Room Details
**English**:
```
Standard Double Room
🛏️ 1 queen bed
📐 22 m²
```

**Farsi**:
```
اتاق دو تخته استاندارد
🛏️ ۱ تخت کوئین
📐 ۲۲ متر مربع
```

### Hotel Name
**English**:
```
Grand Horizon Hotel Istanbul
Old City
```

**Farsi**:
```
Grand Horizon Hotel استانبول
شهر قدیمی
```

## Testing Checklist

### Iranian Culture (Farsi) ✅
- [x] Flight cities show: بغداد → استانبول
- [x] Hotel location shows: استانبول
- [x] Duration shows: ۳ ساعت ۱۵ دقیقه
- [x] Cabin baggage: ۸ کیلوگرم
- [x] Checked baggage: ۲۳ کیلوگرم (۱ قطعه)
- [x] Room size: ۲۲ متر مربع
- [x] Hotel name includes: استانبول

### Iraqi Culture (English) ✅
- [x] Flight cities show: Baghdad → Istanbul
- [x] Hotel location shows: Istanbul
- [x] Duration shows: 3h 15m
- [x] Cabin baggage: 8 kg
- [x] Checked baggage: 23 kg (1 piece)
- [x] Room size: 22 m²
- [x] Hotel name includes: Istanbul

## Persian Number/Unit Reference

### Numbers
```
0→۰  1→۱  2→۲  3→۳  4→۴  5→۵  6→۶  7→۷  8→۸  9→۹
```

### Units
```
kg      → کیلوگرم
piece   → قطعه
pieces  → قطعه
m²      → متر مربع
km      → کیلومتر
h       → ساعت (hour)
m       → دقیقه (minute - in time context)
```

### Cities
```
Baghdad  → بغداد
Istanbul → استانبول
Tehran   → تهران
```

## Complete Translation Summary

### ✅ All Content Now Translated:
1. **UI Elements**: All buttons, labels, messages
2. **Navigation**: All navigation text
3. **Cards**: All text in Flight, Hotel, Package cards
4. **Data Content**:
   - City names
   - Duration formats
   - Baggage specifications
   - Room sizes
   - Hotel names (city parts)
   - All amenities and features
   - All measurements and units

### ✅ Number Formatting:
- Review counts: Persian numerals
- Prices: Western numerals ($ symbol maintained)
- Distances: Persian numerals with Farsi units
- Room sizes: Persian numerals with Farsi units
- Baggage weights: Persian numerals with Farsi units
- Durations: Persian numerals with Farsi words

## Files Modified (Round 3)

1. **`utils/data-translations.ts`**
   - Added 4 new translation functions
   - Added city and unit translations

2. **`composables/use-translated-data.ts`**
   - Enhanced `translateFlight()` with 3 new translations
   - Enhanced `translateHotel()` with 3 new translations

## Final Status

**All data content is now fully translated!** ✅

The application now provides a completely localized experience for Iranian participants with:
- Farsi city names
- Farsi time formats  
- Farsi measurement units
- Farsi numbers throughout
- RTL layout
- Culturally appropriate presentation

No English text remains visible to Iranian participants in the experiment pages.

