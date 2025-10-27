# Travel Booking Experiment Platform

## Overview

This is a Nuxt/Vue experimental platform designed for cross-cultural research on online travel booking decision-making. The study compares Iranian and Iraqi users across different information levels and decision-making processes.

## Experimental Design

### 2×2 Between-Subjects Design

The experiment implements a **2×2 factorial design** with 48 participants (24 Iranian + 24 Iraqi):

1. **Information Level** (Independent Variable)
   - **High Information**: Complete details including ratings, reviews, features, amenities
   - **Low Information**: Basic information only (names, prices, times, locations)

2. **Decision Stages** (Independent Variable)
   - **Single Stage**: Combined flight+hotel package selection
   - **Sequential**: Two-stage process (flight selection → hotel selection)

### Four Experimental Conditions

1. High Information + Single Stage
2. High Information + Sequential
3. Low Information + Single Stage
4. Low Information + Sequential

## Project Structure

```
msc/
├── assets/
│   └── styles/              # Styling system
│       ├── base/            # Base styles (typography, layout, buttons)
│       ├── components/      # Component-specific styles
│       └── tokens/          # Design tokens (colors, spacing, etc.)
├── components/
│   ├── FlightCard.vue       # Flight display card (sequential flow)
│   ├── HotelCard.vue        # Hotel display card (sequential flow)
│   ├── PackageCard.vue      # Package display card (single-stage flow)
│   ├── SingleStageBooking.vue    # Single-stage booking flow
│   └── SequentialBooking.vue     # Sequential booking flow
├── composables/
│   ├── use-experiment-condition.ts   # Experimental condition management
│   ├── use-experiment-session.ts     # Session tracking and data collection
│   └── use-travel-packages.ts        # Travel data management
├── data/
│   ├── flights.data.ts      # Local flight repository
│   └── hotels.data.ts       # Local hotel repository
├── pages/
│   ├── index.vue            # Welcome page (consent & culture selection)
│   ├── booking.vue          # Main booking page (routes to correct flow)
│   └── completion.vue       # Experiment completion page
├── types/
│   ├── experiment.types.ts  # Experiment-specific types
│   └── travel.types.ts      # Travel data types
└── public/
    └── fonts/               # Vazirmatn font files (Persian/Arabic support)
```

## Key Features

### 1. Automatic Random Assignment
- Participants are randomly assigned to one of four experimental conditions
- Equal distribution across conditions

### 2. Culture-Specific Content
- Different flight departure cities based on culture (Tehran for Iranian, Baghdad for Iraqi)
- All flights destination: Istanbul
- Hotel options remain consistent across cultures

### 3. Local Data Storage
- All flight and hotel data stored locally
- No external API calls
- 6 flight options (3 per culture)
- 6 hotel options (shared across cultures)

### 4. Session Tracking
- Participant ID generation
- Session duration tracking
- Selection recording (flight, hotel, or package)
- Completion timestamps

### 5. Responsive UI
- Clean, modern interface
- Visual feedback for selections
- Smooth transitions between stages
- Mobile-friendly design

## Data Collection

### Automatically Recorded Data

1. **Participant Information**
   - Unique participant ID
   - Selected culture (Iranian/Iraqi)
   - Assigned experimental condition

2. **Session Metrics**
   - Start timestamp
   - End timestamp
   - Total duration (seconds)

3. **Selection Data**
   - Selected flight ID (sequential flow)
   - Selected hotel ID (sequential flow)
   - Selected package ID (single-stage flow)

### Experiment Flow

```
Start
  ↓
Welcome Page (Culture Selection)
  ↓
Random Condition Assignment
  ↓
Booking Page
  ├─→ Single Stage Flow
  │   └─→ Select Package → Confirm
  │
  └─→ Sequential Flow
      └─→ Select Flight → Select Hotel → Confirm
  ↓
Completion Page (Summary & Data Display)
```

## Running the Experiment

### Prerequisites

- Node.js 18+ installed
- npm or yarn package manager

### Installation

```bash
# Install dependencies
npm install
```

### Development Mode

```bash
# Start development server
npm run dev
```

The application will be available at `http://localhost:3000`

### Production Build

```bash
# Build for production
npm run build

# Preview production build
npm run preview
```

### Generate Static Site

```bash
# Generate static site
npm run generate
```

## Usage Instructions

### For Participants

1. **Start**: Open the application in a web browser
2. **Select Culture**: Choose Iranian or Iraqi
3. **Complete Booking**: 
   - Single Stage: Select one complete package
   - Sequential: Select flight first, then hotel
4. **Confirm**: Review and confirm your selection
5. **Complete**: View session summary

### For Researchers

1. **Monitor Sessions**: Check browser console for session data
2. **Export Data**: Session data is available in the completion page
3. **Analyze**: Use participant ID, timestamps, and selections for analysis

## Experimental Conditions Explained

### High Information Condition
Displays:
- Flight/Hotel ratings and review counts
- Detailed features and amenities
- Additional information (cancellation policies, distances, etc.)
- All available metadata

### Low Information Condition
Displays:
- Basic identification (airline name, hotel name)
- Core logistics (times, dates, locations)
- Prices
- Star ratings (hotels only)
- Minimal additional information

### Single Stage Decision
- All options presented as complete packages
- Flight and hotel bundled together
- One selection required
- Total price displayed
- Discount badges shown where applicable

### Sequential Decision
- Two-step process
- Step 1: Select from available flights
- Step 2: Select from available hotels
- Separate prices shown
- Total calculated at confirmation

## Data Specifications

### Flight Data Structure
- 6 total flights (3 from Tehran, 3 from Baghdad)
- All flights to Istanbul
- Varying airlines, times, and prices
- Duration: ~3-3.5 hours
- Prices: $380-$520

### Hotel Data Structure
- 6 hotels in Istanbul
- 3-5 star ratings
- 3 nights accommodation
- Varying locations and prices
- Prices: $195-$435
- Different amenities and features

### Package Generation
- Dynamic package creation
- All possible flight+hotel combinations
- Automatic discount calculation (10% chance)
- Final price computation

## Technical Stack

- **Framework**: Nuxt 4.1.0
- **Frontend**: Vue 3.5.20
- **Language**: TypeScript 5.9.2
- **Routing**: Vue Router 4.5.1
- **Styling**: CSS with design tokens
- **Fonts**: Vazirmatn (supports Persian and Arabic)

## Browser Compatibility

- Chrome/Edge (recommended)
- Firefox
- Safari
- Mobile browsers

## Eye-Tracking Integration

**Note**: This platform is designed to be used alongside eye-tracking equipment. The eye-tracking device should:
- Record screen activity
- Capture gaze patterns
- Track fixations and saccades
- Be configured independently

The experiment platform focuses on the UI/UX flow and does not include eye-tracking software integration.

## Research Applications

This platform supports research on:
- Cross-cultural decision-making patterns
- Information processing in travel booking
- Cognitive load in online purchasing
- Sequential vs. simultaneous decision processes
- Cultural differences in technology adoption

## Future Enhancements

Potential additions (not included in current version):
- Post-experiment questionnaires (NASA-TLX, SUS, CSAT)
- Backend data storage
- Admin dashboard for researcher monitoring
- Automated data export
- Session replay capabilities

## Support & Contact

For technical issues or research questions, please contact the research team.

## License

This experimental platform is designed for academic research purposes.

---

**Version**: 1.0.0  
**Last Updated**: October 2025  
**Built with**: Nuxt.js & Vue.js
