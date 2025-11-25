# Farsi Translation and RTL Implementation Summary

## Overview
This document summarizes the complete implementation of Farsi translation and RTL (Right-to-Left) support for the Iranian version of the Travel Booking Experiment application. The homepage remains in English as requested, while all other pages and components support both English and Farsi based on the participant's culture selection.

## Implementation Details

### 1. i18n Infrastructure

#### Files Created:
- **`lang/fa.json`**: Complete Farsi translation file with all UI strings
- **`lang/en.json`**: English translation file (reference)
- **`composables/use-i18n.ts`**: Custom i18n composable for translation management

#### Features:
- Automatic language detection based on experiment condition (Iranian → Farsi, Iraqi → English)
- Type-safe translation keys using TypeScript
- Support for parameterized translations (e.g., city names)
- RTL/LTR direction detection

### 2. RTL Support

#### Files Created/Modified:
- **`app.vue`**: Root component that applies RTL direction based on language
- **`assets/styles/base/rtl.css`**: Comprehensive RTL CSS rules
- **`assets/styles/main.css`**: Updated to include RTL styles

#### RTL Adjustments:
- Text alignment (right-aligned for Farsi)
- Flexbox direction reversal
- Position adjustments (left ↔ right)
- Icon and badge positioning
- Navigation arrows (reversed for RTL)
- Proper number formatting (Arabic-Indic numerals: ۱۲۳۴)

### 3. Pages Translation

All pages except `index.vue` have been fully translated:

#### Translated Pages:
1. **`pages/booking.vue`**
   - Situation indicator
   - Route description with Farsi city names
   - Information level badges

2. **`pages/onboarding/situation-1.vue`**
   - Welcome message
   - Task description
   - Process instructions
   - Important notes

3. **`pages/onboarding/situation-2.vue`**
   - Welcome message for second situation
   - Task description
   - Process instructions
   - What's different section
   - Important reminders

4. **`pages/thank-you-intermediate.vue`**
   - Completion message
   - Summary information
   - Conductor notice
   - Progress indicator

5. **`pages/completion.vue`**
   - Final completion message
   - Participant information
   - Situation summaries
   - Information level order visualization

### 4. Components Translation

All components have been updated with translation support:

#### Card Components:
1. **`components/FlightCard.vue`**
   - Flight information
   - Baggage details
   - Refund policy labels
   - Stops/Direct flight text

2. **`components/HotelCard.vue`**
   - Hotel information
   - Room details
   - Amenities
   - Breakfast included label
   - Cancellation policy

3. **`components/PackageCard.vue`**
   - Package title
   - Savings badge
   - Flight and hotel sections
   - Selection indicator

#### Booking Components:
1. **`components/CombinedBooking.vue`**
   - Package selection banner
   - Confirm booking button

2. **`components/SequentialBooking.vue`**
   - Step indicators
   - Flight/Hotel selection labels
   - Back/Continue buttons

### 5. Data Translation

#### Files Created:
- **`utils/data-translations.ts`**: Translation mappings for data fields
- **`composables/use-translated-data.ts`**: Data translation utilities
- **`composables/use-travel-packages.ts`**: Updated to use translation functions

#### Translated Data Fields:
- **Flight Features**: WiFi, Power outlet, In-flight entertainment, USB charging, Meals, Beverage service, etc.
- **Flight Tags**: Popular, Best Deal, Fastest
- **Hotel Room Types**: Standard Double Room, Deluxe Suite, Family Room, etc.
- **Hotel Amenities**: 24-hour front desk, Restaurant, Bar, Fitness center, Pool, Spa, etc.
- **Hotel Features**: Free WiFi, City view, Air conditioning, Flat-screen TV, Minibar, etc.
- **Rating Descriptions**: Excellent, Wonderful, Very Good, Good, Pleasant
- **Location Names**: Old City, Besiktas, Taksim, Sultanahmet

### 6. Nuxt Configuration

#### Updated Files:
- **`nuxt.config.ts`**: Added HTML lang and dir attributes support

#### Features:
- Dynamic `lang` attribute based on selected language
- Dynamic `dir` attribute (rtl/ltr) based on language
- Vazirmatn font preloading (supports both Latin and Persian scripts)

## Translation Coverage

### UI Strings:
✅ All buttons and labels
✅ All headings and titles
✅ All instructions and descriptions
✅ All status messages
✅ All navigation elements
✅ All form labels

### Data Content:
✅ Flight amenities and features
✅ Hotel amenities and features
✅ Room type descriptions
✅ Location and district names
✅ Rating descriptions
✅ Cancellation policies

### Special Features:
✅ City names (Tehran/Baghdad/Istanbul)
✅ Number formatting (Arabic-Indic numerals)
✅ Duration formatting (۱۲د ۳۴ث for minutes/seconds)
✅ Date and time display

## How It Works

### Language Detection Flow:
1. User selects culture on homepage (Iranian/Iraqi)
2. Experiment condition is saved with culture selection
3. `use-i18n` composable detects culture from condition
4. Language is automatically set (Iranian → Farsi, Iraqi → English)
5. RTL direction is applied for Farsi
6. All components and pages render in the appropriate language

### Translation Process:
```typescript
// In any component
const { t } = useI18n()

// Simple translation
const title = t('booking.title')

// Parameterized translation
const message = t('onboarding.situation1.taskDescription', {
  city: 'Tehran',
  type: 'a travel package'
})
```

### Data Translation Process:
```typescript
// Automatic translation in composables
const { translateFlight, translateHotel } = useTranslatedData()

// Flights and hotels are automatically translated
const flights = getFlights('iranian') // Returns Farsi-translated flights
const hotels = getHotels() // Returns Farsi-translated hotels
```

## Key Design Decisions

1. **Homepage Exclusion**: The homepage (`index.vue`) remains in English as it's managed by the executive person.

2. **Dynamic Translation**: Translations are applied at runtime based on the participant's culture selection, not by URL routing.

3. **Data Translation**: Instead of duplicating all flight/hotel data, we use a translation utility that translates common terms dynamically.

4. **RTL CSS**: Comprehensive RTL CSS rules ensure proper layout in right-to-left mode without breaking left-to-right layouts.

5. **Number Formatting**: Persian numerals (۰۱۲۳۴۵۶۷۸۹) are used for better cultural authenticity.

6. **Font Support**: Vazirmatn font supports both Persian and Latin scripts, ensuring consistent appearance across languages.

## Testing Recommendations

### Test Cases:
1. ✅ Select Iranian culture → Verify all pages are in Farsi
2. ✅ Select Iraqi culture → Verify all pages remain in English
3. ✅ Verify RTL layout works correctly (elements positioned on right side)
4. ✅ Verify numbers display correctly (Persian numerals in Farsi)
5. ✅ Verify all buttons and navigation work in RTL mode
6. ✅ Verify data content (amenities, features) are translated
7. ✅ Verify completion page shows correct translations
8. ✅ Verify homepage stays in English regardless of selection

### Browser Testing:
- Chrome (RTL support)
- Firefox (RTL support)
- Safari (RTL support)

## Maintenance

### Adding New Translations:
1. Add new keys to both `lang/fa.json` and `lang/en.json`
2. Use the keys in components with `t('key.path')`
3. Test with both Iranian and Iraqi cultures

### Adding New Data Terms:
1. Add translations to `utils/data-translations.ts`
2. The translation will automatically apply to all flights/hotels using that term

### Updating RTL Styles:
1. Add new RTL-specific rules to `assets/styles/base/rtl.css`
2. Use the `[dir="rtl"]` selector
3. Test with Farsi language enabled

## Files Summary

### New Files Created:
- `lang/fa.json` (Farsi translations)
- `lang/en.json` (English translations)
- `composables/use-i18n.ts` (i18n composable)
- `composables/use-translated-data.ts` (Data translation utility)
- `utils/data-translations.ts` (Translation mappings)
- `assets/styles/base/rtl.css` (RTL styles)
- `app.vue` (Root component with RTL support)

### Modified Files:
- All pages except `index.vue`
- All components in `components/`
- `composables/use-travel-packages.ts`
- `nuxt.config.ts`
- `assets/styles/main.css`

## Success Metrics

✅ Complete Farsi translation for all UI elements
✅ Proper RTL layout support
✅ Dynamic language switching based on culture
✅ Data content translation
✅ Homepage remains in English
✅ No breaking changes to existing functionality
✅ Type-safe translation implementation
✅ Maintainable and scalable architecture

## Conclusion

The application now fully supports both English (for Iraqi participants) and Farsi (for Iranian participants) with proper RTL layout. The implementation is type-safe, maintainable, and follows Vue.js and Nuxt.js best practices. The homepage remains in English as requested, while all experimental pages and components adapt to the participant's selected culture.

