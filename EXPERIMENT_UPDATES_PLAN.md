# Experiment Design Updates - Implementation Plan

## Changes Requested

### A) High Information Level
1. ✅ Remove pink savings badge 
2. ✅ Use more hotel images instead of airplane images
3. ✅ Add aircraft model display
4. ✅ Add diversity in free-cancellation options

### B) Low Information Level
1. ✅ Don't show price breakdown for flight/hotel separately
2. ✅ Remove flight number
3. ✅ Remove section headers (h4s)
4. ✅ Add free cancellation options
5. ✅ Add subtle info button showing "in-depth" data

### C) All Situations
1. ✅ Make flights round-trip
2. ✅ Add airline logos to cards

## Implementation Steps

### Step 1: Update Type Definitions ✅
- Add `airlineLogo` field to Flight
- Add `return` flight details to Flight
- Change `aircraft` from optional to required
- Add `freeCancellation` to Flight

### Step 2: Update Flight Data
- Add airline logos for all 6 airlines
- Add return flight times for all flights
- Ensure all have aircraft models
- Add varied freeCancellation (mix of true/false)

### Step 3: Update Hotel Data
- Add more images to each hotel (4-5 images minimum)

### Step 4: Update FlightCard Component
- Show airline logo
- Display aircraft model in high info
- Remove flight number in low info
- Show round-trip times
- Show free cancellation badge
- Remove tags/badges in high info (pink badge)

### Step 5: Update HotelCard Component
- No changes needed (already handles freeCancellation)

### Step 6: Update PackageCard Component
- Remove savings badge (pink discount badge)
- Use hotel images instead of flight image
- Show airline logo
- Don't show price breakdown in low info
- Remove section headers in low info
- Show aircraft in high info
- Add info button in low info

### Step 7: Create Info Modal Component
- Shows high-info data in a modal
- Triggered by info button in low info mode
- Shows: ratings, reviews, amenities, detailed features

### Step 8: Update CombinedBooking & SequentialBooking
- No structural changes needed
- Components will handle high/low differences internally

## Airline Logos

Using free airline logos:
1. Turkish Airlines - https://logos-world.net/turkish-airlines-logo/
2. Emirates - https://logos-world.net/emirates-logo/
3. Pegasus - https://logos-world.net/pegasus-airlines-logo/
4. Qatar Airways - https://logos-world.net/qatar-airways-logo/
5. Mahan Air - https://www.mahanair.com/
6. Iran Air - https://www.iranair.com/

## Round-Trip Structure

Example:
```
Outbound: Baghdad → Istanbul
  Depart: 08:30 Dec 15
  Arrive: 11:45 Dec 15
  Duration: 3h 15m

Return: Istanbul → Baghdad  
  Depart: 18:00 Dec 18
  Arrive: 21:15 Dec 18
  Duration: 3h 15m
```

## Free Cancellation Distribution

For diversity, distribute as follows:
- FL001: Yes
- FL002: No
- FL003: Yes
- FL004: Yes
- FL005: No
- FL006: Yes

## Testing Checklist

- [ ] High info combined: Shows aircraft, no pink badge, hotel images
- [ ] High info sequential: Same as above
- [ ] Low info combined: No price breakdown, info button, no headers
- [ ] Low info sequential: Same as above
- [ ] All: Round-trip times visible
- [ ] All: Airline logos visible
- [ ] Info modal works in low info mode
- [ ] Translations work with new fields

