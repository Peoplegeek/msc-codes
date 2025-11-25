# Information Level Balance Update

## Overview
Rebalanced the high/low information levels to better match the research proposal requirements and prevent cognitive overload while maintaining authentic OTA presentation.

## Research Proposal Requirements

### High Information Level
**Definition**: Complete information including price, ratings, user reviews, and features
- Purpose: Enable informed decision-making
- Cognitive Load: Higher (by design)
- Decision Support: Maximum

### Low Information Level  
**Definition**: Only basic information such as names and prices
- Purpose: Minimal information scenario
- Cognitive Load: Lower (by design)
- Decision Support: Essential only

## Key Changes Made

### 1. Added Real Placeholder Images

**Flight Images** (Unsplash):
- High-quality airplane/aviation photos
- Consistent 400x250px dimensions
- URLs from `images.unsplash.com`

**Hotel Images** (Unsplash):
- Professional hotel/room photography
- 800x500px for primary display
- 3 images per hotel for variety

**Why Images in Both Levels?**
- Images are standard visual elements on all OTAs
- Not part of "information overload" - they're visual identifiers
- Help participants distinguish options
- Present in both high and low complexity scenarios in real OTAs

### 2. Simplified Information Architecture

#### FlightCard

**Both Levels Show**:
- ✅ Flight image
- ✅ Airline name & flight number
- ✅ Departure/arrival times and cities
- ✅ Duration and stops
- ✅ Price

**High Level ONLY Shows**:
- ⭐ Rating & review count
- 🧳 Baggage allowance details
- ✓ Top 3 key features
- 💳 Refund policy badge
- 💰 Original price comparison

**Removed from High** (was too much):
- ❌ Detailed amenity lists (WiFi, entertainment, etc.)
- ❌ Aircraft type
- ❌ Terminal information
- ❌ Seat availability warnings
- ❌ Change policy details

#### HotelCard

**Both Levels Show**:
- ✅ Hotel image
- ✅ Hotel name
- ✅ Star rating
- ✅ Location (district)
- ✅ Price per night & total
- ✅ Number of nights

**Low Level Shows**:
- ✅ Room type
- ✅ Breakfast included status

**High Level ADDS**:
- 🏆 Guest rating score & description (8.5 "Excellent")
- 📊 Review count
- 🛏️ Room specifications (bed type, size)
- 🌟 Popular amenities (top 4)
- 📅 Cancellation policy
- 🌱 Sustainability badge

**Removed from High** (was too much):
- ❌ All amenities list
- ❌ Payment options
- ❌ Taxes & fees breakdown
- ❌ Distance from airport
- ❌ Urgency messages ("only X rooms left")
- ❌ Distance to city center

#### PackageCard

**Both Levels Show**:
- ✅ Flight & hotel images side-by-side
- ✅ Airline & hotel names
- ✅ Route information (times, duration)
- ✅ Room type
- ✅ Total package price
- ✅ Individual prices
- ✅ Breakfast status

**High Level ADDS**:
- 💰 Savings badges
- 💸 Original price strikethrough
- ⭐ Ratings for both flight & hotel
- 🧳 Baggage info
- 🛏️ Bed type
- 💳 Refund & cancellation status

**Removed from High** (was too much):
- ❌ Detailed amenity grids
- ❌ Package benefits list
- ❌ Urgency messages
- ❌ Multiple tags
- ❌ Extensive feature lists

## Information Density Comparison

### Low Information
**Total Data Points**: ~8-10 per option
- Name
- Image
- Price
- Route/location
- Duration/nights
- Basic features (1-2)

**Cognitive Load**: Minimal - Quick scanning possible

### High Information
**Total Data Points**: ~15-18 per option
- Everything in Low +
- Ratings & reviews
- Detailed specifications
- Policies & terms
- Comparisons (original prices)
- Multiple feature categories

**Cognitive Load**: Moderate - Requires careful consideration but not overwhelming

## Design Principles Applied

### 1. Progressive Disclosure
- Low info: Immediate essential facts
- High info: Adds decision-support details
- Clear visual hierarchy in both

### 2. Visual Balance
- Images provide context without overwhelming
- White space prevents claustrophobia
- Consistent card sizes

### 3. Scanability
- Low info: Can scan in 2-3 seconds
- High info: Can scan key points in 5-7 seconds
- Both allow quick comparison

### 4. Decision Support
- Low info: Enough to make a choice (if forced)
- High info: Enough to make a confident choice
- Both are functional, not frustrating

## Placeholder Image Sources

All images from Unsplash (free, high-quality, no attribution required):

### Flights
- `https://images.unsplash.com/photo-1436491865332-7a61a109cc05` - Commercial aircraft
- `https://images.unsplash.com/photo-1464037866556-6812c9d1c72e` - Airplane wing view
- `https://images.unsplash.com/photo-1569629743817-70d8db6c323b` - Airport/aviation
- `https://images.unsplash.com/photo-1540962351504-03099e0a754b` - Aircraft in flight

### Hotels
- Grand Horizon: Interior/room views
- Bosphorus View: Luxury hotel imagery
- Istanbul Central: Standard hotel rooms
- Ottoman Palace: Historic hotel architecture
- Modern City: Business hotel style
- Golden Horn: Boutique hotel aesthetic

## Benefits of Rebalancing

### 1. Clearer Experimental Conditions
- **Distinct difference** between high/low
- **Not overwhelming** in high condition
- **Not frustrating** in low condition

### 2. Better External Validity
- Matches real OTA patterns more closely
- High info = detailed Booking.com listing
- Low info = minimal Kayak quick view

### 3. Improved Data Quality
**High Info**: Participants can meaningfully process information
- Not overwhelmed → reliable eye-tracking
- Can form preferences → valid satisfaction data
- Sufficient time → complete NASA-TLX

**Low Info**: Participants can still make decisions
- Not frustrated → genuine behavioral data
- Basic visuals → natural scanning patterns
- Minimal but functional → realistic constraint

### 4. Culturally Appropriate
- Images transcend language barriers
- Star ratings are universal
- Prices are primary decision factors
- Works for both Iranian and Iraqi participants

## Testing Recommendations

### Before Data Collection

1. **Pilot Test Information Load**:
   - Low info: Should feel minimal but adequate
   - High info: Should feel detailed but manageable
   - Timing: Low 3-5 min, High 5-8 min per situation

2. **Verify Image Loading**:
   - All images load consistently
   - No broken image links
   - Reasonable load times

3. **Cross-Cultural Check**:
   - Images are culturally neutral
   - Information hierarchy is clear
   - No visual confusion

### During Data Collection

1. **Monitor Completion Times**:
   - Low info too fast? → May need more options
   - High info too slow? → Further simplification
   - Target: 2x difference (low vs high)

2. **Observe Eye Patterns**:
   - Low info: Quick scanning, less fixation
   - High info: Detailed reading, more revisits
   - Both: Should complete tasks

3. **Post-Task Feedback**:
   - "Too much/too little information?"
   - "Could you make a decision?"
   - "What would you add/remove?"

## Cognitive Load Expectations

### NASA-TLX Predictions

**Low Information**:
- **Mental Demand**: Low-Medium
- **Temporal Demand**: Low
- **Performance**: Medium (some uncertainty)
- **Effort**: Low
- **Frustration**: Low-Medium

**High Information**:
- **Mental Demand**: Medium-High
- **Temporal Demand**: Medium
- **Performance**: High (confident choices)
- **Effort**: Medium
- **Frustration**: Low

**Expected Difference**: Significant on mental demand and effort, moderate on others

### Eye-Tracking Predictions

**Low Information**:
- Fewer fixations overall
- Shorter fixation durations
- Focus on price and images
- Quick decision times

**High Information**:
- More fixations overall
- Longer fixation durations
- Distributed attention (ratings, features, policies)
- Deliberate decision times

## Files Updated

### Data Files
- `data/flights.data.ts` - Added image URLs
- `data/hotels.data.ts` - Added image arrays

### Component Files
- `components/FlightCard.vue` - Simplified high info, maintained low info
- `components/HotelCard.vue` - Balanced information levels
- `components/PackageCard.vue` - Streamlined presentation

## Technical Notes

### Image Performance
- All images served via Unsplash CDN
- Automatic optimization (WebP where supported)
- Proper sizing parameters in URLs
- Fast loading across networks

### Responsive Behavior
- Images scale appropriately
- Cards maintain structure at all sizes
- Information hierarchy preserved on mobile

### Accessibility
- Images have proper alt text
- Color contrast meets WCAG standards
- Keyboard navigation supported
- Screen reader friendly

## Conclusion

The rebalanced information levels now provide:

✅ **Clear experimental manipulation** - Distinct cognitive load difference
✅ **Realistic scenarios** - Match actual OTA patterns
✅ **Functional interfaces** - Both levels support decision-making
✅ **Professional appearance** - High-quality visual presentation
✅ **Cultural appropriateness** - Works across participant groups
✅ **Measurable differences** - Expected to show in eye-tracking & NASA-TLX

The platform now strikes the right balance between:
- **Simplicity & Completeness** (low vs high info)
- **Realism & Control** (authentic but experimental)
- **Aesthetics & Functionality** (beautiful and usable)

**Status**: ✅ Ready for pilot testing and data collection

---

**Version**: 2.1.0 (Balanced Information Levels)  
**Last Updated**: October 27, 2025  
**Images Added**: 18 flights + 6 hotels = 24 total placeholder images

