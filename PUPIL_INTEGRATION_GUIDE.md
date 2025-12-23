# Pupil Labs Eye Tracker Integration

## Overview

This document describes the comprehensive integration of Pupil Labs eye tracking system with the travel booking experiment platform. The integration sends detailed annotations (events) to Pupil Capture/Service for every significant interaction and state change during the experiment.

## Architecture

### Components

1. **Server-Side Bridge** (`server/utils/pupil.ts`)
   - ZeroMQ-based communication with Pupil Remote API
   - Automatic time synchronization with Pupil's time base
   - MessagePack encoding for data serialization
   - Connection management and error handling

2. **API Endpoint** (`server/api/pupil/event.post.ts`)
   - RESTful endpoint for frontend → Pupil communication
   - Handles event label and data payload
   - Validates requests and forwards to Pupil

3. **Scroll Tracking** (`composables/usePupil.ts`)
   - Granular scroll event detection (start, progress, end)
   - Throttled to prevent network congestion
   - Rich contextual data (position, percentage, speed, direction)

4. **Experiment Tracking** (`composables/usePupilTracking.ts`)
   - Comprehensive event tracking composable
   - Automatic context enrichment (participant ID, culture, situation, etc.)
   - Type-safe event data structures

## Event Taxonomy

### 1. Page Lifecycle Events

#### `page_enter`
Fired when a page is mounted.

**Data:**
```typescript
{
  participant_id: string
  culture: 'iranian' | 'iraqi'
  decision_stages: 'combined' | 'sequential'
  situation_number: 1 | 2
  info_level: 'high' | 'low'
  path: string
  timestamp_ms: number
  page_name: string
  page_enter_time: number
}
```

#### `page_exit`
Fired when a page is unmounted.

**Data:**
```typescript
{
  // ... base data ...
  page_name: string
  page_exit_time: number
  dwell_time_ms: number  // Time spent on page
}
```

**Pages Tracked:**
- `index_configuration` - Initial configuration page
- `onboarding_situation_1` - Situation 1 briefing
- `onboarding_situation_2` - Situation 2 briefing
- `booking` - Main booking interface
- `thank_you_intermediate` - Between situations
- `completion` - Final summary

---

### 2. Experiment Configuration Events

#### `culture_selected`
Fired when participant selects their culture.

**Data:**
```typescript
{
  // ... base data ...
  selected_culture: 'iranian' | 'iraqi'
}
```

#### `decision_stages_selected`
Fired when decision process type is selected.

**Data:**
```typescript
{
  // ... base data ...
  selected_decision_stages: 'combined' | 'sequential'
}
```

#### `experiment_initialize`
Fired when experiment begins (after configuration).

**Data:**
```typescript
{
  // ... base data ...
  experiment_started: true
  info_level_order: ['high' | 'low', 'high' | 'low']
}
```

---

### 3. Situation (Task) Events

#### `situation_start`
Fired when a situation/task begins.

**Data:**
```typescript
{
  // ... base data ...
  situation_number: 1 | 2
  situation_start_time: number
}
```

#### `situation_end`
Fired when a situation/task is completed.

**Data:**
```typescript
{
  // ... base data ...
  situation_number: 1 | 2
  situation_end_time: number
  situation_duration_ms: number
}
```

---

### 4. Scroll Events

#### `scroll_start`
Fired once when scrolling begins.

**Data:**
```typescript
{
  scroll_x: number
  scroll_y: number
  scroll_start_y: number
  viewport_width: number
  viewport_height: number
  document_width: number
  document_height: number
  scroll_percentage: number  // 0-100
  path: string
  timestamp_ms: number
}
```

#### `scroll_progress`
Fired during active scrolling (with throttling).

**Data:**
```typescript
{
  // ... scroll position data ...
  direction: 'up' | 'down' | 'none'
  delta_y: number           // Change since last event
  total_delta_y: number     // Total change from start
  duration_ms: number       // Time since scroll start
}
```

#### `scroll_end`
Fired 150ms after scrolling stops.

**Data:**
```typescript
{
  // ... scroll position data ...
  scroll_start_y: number
  scroll_end_y: number
  total_delta_y: number
  duration_ms: number
  avg_speed_px_per_ms: number
}
```

---

### 5. Selection Events

#### `card_view`
Fired when a card becomes visible (can be implemented with Intersection Observer).

**Data:**
```typescript
{
  // ... base data ...
  card_type: 'flight' | 'hotel' | 'package'
  card_id: string
  card_visible: true
  // ... additional card-specific data ...
}
```

#### `card_click`
Fired when a card is clicked.

**Data:**
```typescript
{
  // ... base data ...
  card_type: 'flight' | 'hotel' | 'package'
  card_id: string
  interaction_type: 'click'
  // ... card-specific data ...
}
```

#### `card_hover`
Fired when hovering ends on a card (if duration > threshold).

**Data:**
```typescript
{
  // ... base data ...
  card_type: 'flight' | 'hotel' | 'package'
  card_id: string
  interaction_type: 'hover'
  hover_duration_ms: number
}
```

#### `selection_made`
Fired when user selects a flight, hotel, or package.

**Data (Package):**
```typescript
{
  // ... base data ...
  item_type: 'package'
  item_id: string
  selection_changed: boolean
  previous_selection_id?: string
  package_name: string
  flight_id: string
  hotel_id: string
  final_price: number
  has_discount: boolean
  airline: string
  hotel_name: string
  flight_price: number
  hotel_price: number
}
```

**Data (Flight):**
```typescript
{
  // ... base data ...
  item_type: 'flight'
  item_id: string
  selection_changed: boolean
  previous_selection_id?: string
  airline: string
  flight_number: string
  price: number
  departure_city: string
  arrival_city: string
  departure_time: string
  arrival_time: string
  duration: string
  stops: number
  rating?: number
  reviews?: number
}
```

**Data (Hotel):**
```typescript
{
  // ... base data ...
  item_type: 'hotel'
  item_id: string
  selection_changed: boolean
  previous_selection_id?: string
  hotel_name: string
  price: number
  stars: number
  location: string
  neighborhood: string
  nights: number
  rating?: number
  reviews?: number
}
```

---

### 6. Confirmation Events

#### `booking_confirmed`
Fired when user confirms their final selection.

**Data:**
```typescript
{
  // ... base data ...
  confirmation_type: 'package' | 'flight_then_hotel'
  total_price: number
  confirmed_at: number
  // Package confirmation:
  package_id?: string
  flight_id: string
  hotel_id: string
  flight_airline: string
  hotel_name: string
  has_discount?: boolean
  flight_price: number
  hotel_price: number
}
```

---

### 7. Modal Interaction Events

#### `info_modal_open`
Fired when information modal is opened.

**Data:**
```typescript
{
  // ... base data ...
  modal_for: 'flight' | 'hotel' | 'package'
  item_id: string
  modal_opened_at: number
}
```

#### `info_modal_close`
Fired when information modal is closed.

**Data:**
```typescript
{
  // ... base data ...
  modal_for: 'flight' | 'hotel' | 'package'
  item_id: string
  modal_closed_at: number
  view_duration_ms: number
}
```

---

### 8. Navigation Events

#### `step_transition`
Fired when moving forward through sequential booking steps.

**Data:**
```typescript
{
  // ... base data ...
  from_step: string  // e.g., 'flight_selection'
  to_step: string    // e.g., 'hotel_selection'
  transition_at: number
}
```

#### `back_navigation`
Fired when using back button in sequential flow.

**Data:**
```typescript
{
  // ... base data ...
  from_step: string
  to_step: string
  navigation_type: 'back'
  navigated_at: number
}
```

---

### 9. Button Interaction Events

#### `button_click`
Fired for all major button clicks.

**Data:**
```typescript
{
  // ... base data ...
  button_label: string
  button_action: string
  clicked_at: number
  // ... additional context ...
}
```

**Examples:**
- `initialize_experiment` - Start button on config page
- `start_situation_1` - Begin situation 1
- `start_situation_2` - Begin situation 2
- `continue_to_onboarding` - After configuration
- `continue_to_situation_2` - Between situations
- `restart_experiment` - On completion page

---

## Data Analysis Considerations

### Areas of Interest (AOI) Definition

For Pupil Player/Cloud analysis, define these AOIs:

1. **Card-level AOIs:**
   - Each flight card
   - Each hotel card
   - Each package card
   - Card price sections
   - Card rating sections (high-info only)
   - Card feature sections (high-info only)

2. **UI Element AOIs:**
   - Confirmation buttons
   - Navigation buttons (next, back)
   - Info buttons (ℹ️)
   - Header information

3. **Content Section AOIs:**
   - Flight departure times
   - Flight arrival times
   - Hotel names
   - Price displays
   - Discount badges
   - Rating displays

### Synchronization Strategy

1. **Time Alignment:**
   - All events include `timestamp_ms` from `Date.now()`
   - Server synchronizes with Pupil time on connect
   - Time offset applied automatically

2. **Event Ordering:**
   - Events are sent sequentially (await in composable)
   - ZeroMQ REQ/REP pattern ensures order

3. **Session Identification:**
   - `participant_id` included in all events
   - Links annotation data to Pupil recording

### Analysis Metrics

**Decision-Making Metrics:**
- Time to first selection
- Number of selection changes
- Time between selection and confirmation
- Scroll patterns before selection

**Information Processing:**
- Dwell time on cards
- Modal open frequency and duration
- Scroll depth and patterns
- Re-visit frequency (scroll back events)

**Cognitive Load Indicators:**
- Situation duration
- Number of comparisons (hover/click events)
- Back navigation frequency (uncertainty)
- Scroll speed variations

**Cross-Cultural Comparison:**
- Compare all metrics across cultures
- Situation × Culture interactions
- Info level × Culture interactions

---

## Setup Instructions

### Prerequisites

1. **Pupil Capture/Service** running on localhost
2. **Network API Plugin** enabled (default port 50020)
3. **Node.js** dependencies installed:
   ```bash
   npm install
   ```

### Configuration

The Pupil Remote URI is configured in `server/utils/pupil.ts`:

```typescript
const PUPIL_REMOTE_URI = "tcp://127.0.0.1:50020"
```

Change if using a different host/port.

### Running the Experiment

1. **Start Pupil Capture:**
   ```bash
   # On the eye-tracking computer
   pupil_capture
   ```

2. **Calibrate the eye tracker**

3. **Start the experiment server:**
   ```bash
   npm run dev
   # or
   npm run build && npm run preview
   ```

4. **Begin recording in Pupil Capture**

5. **Run experiment session**
   - Navigate to the experiment URL
   - Events will be sent automatically to Pupil

### Troubleshooting

**Connection Failed:**
- Verify Pupil Capture is running
- Check Network API plugin is enabled
- Ensure port 50020 is accessible
- Check server console for error messages

**Events Not Recording:**
- Check Pupil is recording
- Verify network connectivity
- Check browser console for errors
- Ensure `await` is used for critical events

**Time Sync Issues:**
- Restart Pupil connection
- Check system time accuracy
- Verify time offset in server logs

---

## Future Enhancements

### Potential Additions:

1. **Card Hover Tracking:**
   - Track hover duration on each card
   - Correlation with eye fixations

2. **Intersection Observer:**
   - Automatic AOI entry/exit events
   - Card visibility tracking

3. **Reading Behavior:**
   - Section-specific dwell time
   - Reading pattern analysis

4. **Mouse Movement:**
   - Cursor trajectory recording
   - Hover patterns

5. **Advanced Modals:**
   - Section-specific modal interactions
   - Image zoom tracking

---

## References

- [Pupil Labs Documentation](https://docs.pupil-labs.com/)
- [Pupil Network API](https://docs.pupil-labs.com/core/developer/network-api/)
- [ZeroMQ Guide](https://zeromq.org/get-started/)

---

**Version:** 1.0  
**Last Updated:** December 2024  
**Maintained by:** Research Team

