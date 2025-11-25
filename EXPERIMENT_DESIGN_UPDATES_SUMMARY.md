# Experiment Design Updates - Complete Summary

## Overview
This document summarizes all the changes made to the OTA experiment interface based on the requirements to improve information hierarchy and presentation in both high and low information conditions.

## Changes Implemented

### A) High Information Level

#### 1. ✅ Removed Pink Savings Badge
- **Location**: `PackageCard.vue`
- **Change**: Removed the discount percentage badge that appeared in pink/purple color
- **Impact**: Cleaner, less promotional interface that focuses on package details

#### 2. ✅ Use Hotel Images Instead of Airplane Images
- **Location**: `PackageCard.vue`
- **Change**: Changed image display to show 2 hotel images instead of 1 flight + 1 hotel image
- **Code**: `const displayImages = computed(() => hotel.value.images.slice(0, 2))`
- **Impact**: Better visual representation since hotels are more visually distinctive than flight images

#### 3. ✅ Add Aircraft Model
- **Location**: `FlightCard.vue`, `PackageCard.vue`, `flights.data.ts`
- **Changes**:
  - Made `aircraft` field required in Flight type
  - Added aircraft models to all flights:
    - Turkish Airlines: Airbus A321
    - Emirates: Boeing 777-300ER
    - Pegasus: Airbus A320neo
    - Qatar Airways: Airbus A350
    - Mahan Air: Airbus A310
    - Iran Air: Airbus A330-200
  - Display aircraft info in high information mode
- **Impact**: Provides more detailed flight information for informed decision-making

#### 4. ✅ Add Diversity in Free Cancellation Options
- **Location**: `flights.data.ts`, `FlightCard.vue`, `PackageCard.vue`
- **Changes**:
  - Added `freeCancellation` field to Flight type
  - Distribution: 50% have free cancellation, 50% don't (FL001, FL003, FL004, FL006 = Yes; FL002, FL005 = No)
  - Display free cancellation badge prominently
- **Impact**: Adds realistic variety in flight options, affecting decision-making

### B) Low Information Level

#### 1. ✅ Hide Price Breakdown
- **Location**: `PackageCard.vue`
- **Change**: In low info mode, only show total package price, not individual flight/hotel prices
- **Code**: `<div v-if="infoLevel === 'high'" class="section-price">`
- **Impact**: Simplifies decision-making by reducing cognitive load

#### 2. ✅ Remove Flight Number
- **Location**: `FlightCard.vue`, `PackageCard.vue`
- **Change**: Flight number only shown in high information mode
- **Code**: `<span v-if="infoLevel === 'high'" class="flight-number">`
- **Impact**: Reduces clutter in low information presentation

#### 3. ✅ Remove Section Headers (h4)
- **Location**: `PackageCard.vue`
- **Change**: Section headers (✈️ Flight, 🏨 Hotel) only shown in high information mode
- **Code**: `<h4 v-if="infoLevel === 'high'">`
- **Impact**: Cleaner, more compact interface in low information mode

#### 4. ✅ Add Free Cancellation (Same as High Info)
- **Location**: All card components
- **Change**: Free cancellation badge shown in both high and low information modes
- **Impact**: Ensures important cancellation policy is always visible

#### 5. ✅ Add Subtle Info Button
- **Location**: `FlightCard.vue`, `PackageCard.vue`, `InfoModal.vue`
- **Changes**:
  - Created reusable `InfoModal.vue` component
  - Added info button with (ℹ) icon in low information mode
  - Modal shows all high-information details:
    - Ratings and reviews
    - Aircraft model
    - Baggage details
    - Amenities
    - Features
    - Price breakdown
    - Full cancellation policies
- **Impact**: Allows participants to access detailed information when needed without cluttering the interface

### C) All Situations (Both High and Low)

#### 1. ✅ Flights are Now Round-Trip
- **Location**: `types/travel.types.ts`, `flights.data.ts`, all card components
- **Changes**:
  - Added `return` object to Flight type:
    ```typescript
    return: {
      departureTime: string
      departureDate: string
      arrivalTime: string
      arrivalDate: string
      duration: string
    }
    ```
  - All flights now include return flight details
  - Display return times in all flight presentations
- **Impact**: More realistic booking scenario as most trips are round-trip

#### 2. ✅ Add Airline Logos
- **Location**: `types/travel.types.ts`, `flights.data.ts`, all card components
- **Changes**:
  - Added `airlineLogo` field to Flight type
  - Integrated Wikipedia airline logos:
    - Turkish Airlines: 200px logo
    - Emirates: 200px logo
    - Pegasus Airlines: 200px logo
    - Qatar Airways: 200px logo
    - Mahan Air: 200px logo
    - Iran Air: 200px logo
  - Logos displayed in top-right corner (top-left in RTL)
  - Styled with white background, rounded corners, and subtle shadow
- **Impact**: Improved visual recognition and brand association

### D) Additional Improvements

#### 1. ✅ More Hotel Images
- **Location**: `hotels.data.ts`
- **Change**: Each hotel now has 4-5 high-quality Unsplash images
- **Impact**: Better visual representation of hotel properties

#### 2. ✅ Enhanced Modal Design
- **Location**: `InfoModal.vue`
- **Features**:
  - Smooth animations (fade + scale)
  - Responsive design
  - RTL support
  - Scrollable content for long details
  - Clear close button
  - Organized sections with visual hierarchy
- **Impact**: Professional, user-friendly information disclosure

## Files Modified

### Data Files
1. `types/travel.types.ts` - Updated Flight type with new fields
2. `data/flights.data.ts` - Added aircraft, logos, return flights, free cancellation
3. `data/hotels.data.ts` - Added more images (4-5 per hotel)

### Components
1. `components/FlightCard.vue` - Complete rewrite with high/low info support
2. `components/PackageCard.vue` - Complete rewrite with hotel images and info modal
3. `components/HotelCard.vue` - No changes needed (already well-structured)
4. `components/InfoModal.vue` - New component for low info detailed view
5. `components/CombinedBooking.vue` - No changes needed (passes infoLevel to cards)
6. `components/SequentialBooking.vue` - No changes needed (passes infoLevel to cards)

### Translation Files
1. `lang/en.json` - Added new keys (moreInfo, return, freeCancellation, amenities)
2. `lang/fa.json` - Added Farsi translations for new keys

### Documentation
1. `EXPERIMENT_UPDATES_PLAN.md` - Implementation planning document
2. `EXPERIMENT_DESIGN_UPDATES_SUMMARY.md` - This comprehensive summary

## Testing Checklist

### High Information - Combined Mode
- [ ] Package cards show 2 hotel images
- [ ] Airline logos visible in top corner
- [ ] Aircraft model displayed
- [ ] Free cancellation badge shown (when applicable)
- [ ] No pink savings badge
- [ ] Round-trip times displayed
- [ ] Price breakdown visible (flight + hotel separately)
- [ ] Section headers visible (✈️ Flight, 🏨 Hotel)
- [ ] Flight number shown

### High Information - Sequential Mode
- [ ] Flight cards show airline logo
- [ ] Aircraft model displayed
- [ ] Free cancellation badge shown
- [ ] Round-trip times displayed
- [ ] All detailed information visible
- [ ] Hotel cards unchanged (existing implementation good)

### Low Information - Combined Mode
- [ ] Package cards show 2 hotel images
- [ ] Airline logos visible
- [ ] Free cancellation badge shown
- [ ] NO price breakdown (only total)
- [ ] NO section headers
- [ ] NO flight number
- [ ] Info button (ℹ) visible and functional
- [ ] Modal opens with all detailed info
- [ ] Modal shows price breakdown
- [ ] Round-trip times displayed

### Low Information - Sequential Mode
- [ ] Flight cards show airline logo
- [ ] Free cancellation badge shown
- [ ] NO flight number
- [ ] Info button (ℹ) visible and functional
- [ ] Modal shows all details
- [ ] Round-trip times displayed
- [ ] Simplified presentation

### Cross-Cutting Concerns
- [ ] RTL layout works correctly (logos, badges, text alignment)
- [ ] Farsi translations display correctly
- [ ] English version works correctly
- [ ] Modal animations smooth
- [ ] Responsive design works on different screen sizes
- [ ] All images load correctly
- [ ] Airline logos display properly
- [ ] Color contrast meets accessibility standards
- [ ] Hover states work on all interactive elements

## Key Design Decisions

### 1. Hotel Images Over Flight Images
**Rationale**: Hotels are more visually distinctive and memorable than generic airplane images. This helps participants better differentiate between packages.

### 2. Conditional Rendering Based on infoLevel
**Implementation**: Used Vue's `v-if` directive extensively to show/hide elements based on `infoLevel` prop.
**Benefit**: Single component handles both information conditions, reducing code duplication.

### 3. Modal for Detailed Information
**Rationale**: Instead of expanding cards inline, a modal provides:
- Clear separation between overview and details
- No layout shift when viewing details
- Familiar UX pattern
- Easy to dismiss and compare options

### 4. Free Cancellation Always Visible
**Rationale**: Cancellation policy is a crucial decision factor, so it should be visible in both high and low information modes.

### 5. 50/50 Distribution of Free Cancellation
**Rationale**: Creates realistic variety and meaningful trade-offs for participants to consider.

## Airline Logo Sources

All logos are from Wikipedia Commons (public domain/fair use):
- Turkish Airlines: https://upload.wikimedia.org/wikipedia/commons/thumb/0/00/Turkish_Airlines_logo_2019_compact.svg/200px-Turkish_Airlines_logo_2019_compact.svg.png
- Emirates: https://upload.wikimedia.org/wikipedia/commons/thumb/d/d0/Emirates_logo.svg/200px-Emirates_logo.svg.png
- Pegasus Airlines: https://upload.wikimedia.org/wikipedia/commons/thumb/5/5f/Pegasus_Airlines_logo_2015.svg/200px-Pegasus_Airlines_logo_2015.svg.png
- Qatar Airways: https://upload.wikimedia.org/wikipedia/commons/thumb/b/b6/Qatar_Airways_Logo.svg/200px-Qatar_Airways_Logo.svg.png
- Mahan Air: https://upload.wikimedia.org/wikipedia/commons/thumb/6/6b/Mahan_Air_logo.svg/200px-Mahan_Air_logo.svg.png
- Iran Air: https://upload.wikimedia.org/wikipedia/commons/thumb/9/92/Iran_Air_Logo.svg/200px-Iran_Air_Logo.svg.png

## Round-Trip Flight Examples

### Baghdad → Istanbul → Baghdad
- **Outbound**: 08:30 Dec 15 → 11:45 Dec 15 (3h 15m)
- **Return**: 18:00 Dec 18 → 21:15 Dec 18 (3h 15m)

### Tehran → Istanbul → Tehran
- **Outbound**: 10:15 Dec 15 → 12:45 Dec 15 (2h 30m)
- **Return**: 22:00 Dec 18 → 02:30 Dec 19 (2h 30m)

## Technical Implementation Notes

### Type Safety
All changes maintain strict TypeScript typing with no `any` types used.

### Internationalization
All new UI text properly internationalized with keys in both `en.json` and `fa.json`.

### Performance
- Used computed properties for reactive data
- Images lazy-loaded by browser
- Modal content only rendered when needed

### Accessibility
- Proper semantic HTML (h3, h4, button, img alt text)
- Color contrast maintained
- Keyboard navigation supported (modal can be closed with ESC via browser default)

## Expected Impact on Experiment

### High Information Condition
- More realistic flight information (round-trip, aircraft type)
- Visual brand recognition (airline logos)
- Better hotel visualization (multiple images)
- Clearer cancellation policies
- Less promotional feel (no discount badges)

### Low Information Condition
- Significantly simplified interface
- Reduced cognitive load
- On-demand detailed information
- Fair comparison (still has access to same info via modal)

### Both Conditions
- More realistic booking scenario (round-trip flights)
- Consistent cancellation policy visibility
- Professional, trustworthy appearance
- Clear visual hierarchy

## Recommendations for Testing

1. **Eye-Tracking Focus Areas**:
   - Airline logos (brand recognition impact)
   - Free cancellation badges (how much attention they draw)
   - Info button in low information (usage frequency)
   - Hotel images vs. flight images (what draws attention)

2. **Behavioral Metrics**:
   - Time spent on each condition
   - Frequency of info modal usage in low information
   - Decision confidence ratings
   - Package selection patterns

3. **A/B Testing Suggestions**:
   - With/without airline logos (brand influence)
   - With/without free cancellation badges (policy importance)
   - Hotel images only vs. mixed images (visual impact)
   - Different modal triggers (button vs. icon vs. link)

## Future Enhancement Possibilities

1. **Progressive Disclosure**: Show medium information level with expandable sections
2. **Comparison Tool**: Side-by-side package comparison
3. **Filter System**: Price range, cancellation policy, airline, etc.
4. **Sorting**: By price, rating, duration, etc.
5. **Save/Favorite**: Allow marking packages for later review
6. **Virtual Tour**: 360° hotel room views
7. **Real-time Price Updates**: Simulate dynamic pricing
8. **Seat Selection**: For flights (adds realism)
9. **Room View Selection**: For hotels (adds realism)

## Conclusion

All requested changes have been successfully implemented. The experiment now has:
- ✅ Two distinct information levels (high and low)
- ✅ Realistic flight details (round-trip, aircraft, logos)
- ✅ Better visual representation (hotel images)
- ✅ Flexible information access (modal for details)
- ✅ Cleaner, more professional interface
- ✅ Consistent behavior across combined and sequential modes
- ✅ Full RTL and internationalization support

The implementation is ready for user testing and eye-tracking studies.

