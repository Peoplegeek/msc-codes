# Updated Experimental Design - Mixed Design

## Overview

The experiment platform now implements a **Mixed Factorial Design** combining between-subjects and within-subjects factors for a comprehensive cross-cultural study on online travel booking decision-making.

## Experimental Design

### Mixed 2×2 Design

**Between-Subjects Factors** (Pre-assigned):
1. **Culture**: Iranian vs. Iraqi
2. **Decision Process**: Combined (Single Page) vs. Sequential (Two Steps)

**Within-Subjects Factor** (Randomized):
- **Information Level**: High vs. Low (each participant experiences both)

### Sample Structure (N=48)

| Culture | Combined | Sequential | Total |
|---------|----------|------------|-------|
| Iranian | 12       | 12         | 24    |
| Iraqi   | 12       | 12         | 24    |
| **Total** | **24** | **24**     | **48** |

**Important**: Each participant completes **TWO booking tasks** (one with high information, one with low information, randomized order).

## Experimental Flow

```
1. Configuration/Assignment
   ↓
2. Onboarding: Situation 1
   ↓
3. Booking Task: Situation 1
   ↓
4. Intermediate Thank You Page (notify conductor)
   ↓
5. Onboarding: Situation 2
   ↓
6. Booking Task: Situation 2
   ↓
7. Final Completion Page (full summary)
```

## Configuration Options

### Method 1: URL Parameters (Recommended)

```
http://localhost:3000/?culture=iranian&stages=combined
http://localhost:3000/?culture=iraqi&stages=sequential
```

**Parameters:**
- `culture`: `iranian` or `iraqi`
- `stages`: `combined` or `sequential`

### Method 2: Manual Configuration

1. Open the application
2. Select participant culture (Iranian/Iraqi)
3. Select decision process (Combined/Sequential)
4. System automatically randomizes information level order
5. Click "Initialize Experiment"

## Information Level Randomization

The system automatically randomizes the order of information levels:
- 50% chance: High → Low
- 50% chance: Low → High

This counterbalancing controls for order effects.

## Page Structure

### 1. Index Page (`/`)
- Configuration interface
- URL parameter support
- Condition initialization
- Random info level order generation

### 2. Onboarding Pages

#### Situation 1 (`/onboarding/situation-1`)
- Introduction to first booking task
- Explanation of decision process
- Current information level description
- Eye-tracking reminder

#### Situation 2 (`/onboarding/situation-2`)
- Introduction to second booking task
- Highlights what's different (info level change)
- Same decision process reminder
- Eye-tracking reminder

### 3. Booking Page (`/booking`)
- Routes to Combined or Sequential flow
- Displays current situation number (1 or 2)
- Shows current information level badge
- Adaptive to assigned condition

### 4. Intermediate Thank You (`/thank-you-intermediate`)
- Situation 1 completion summary
- Selection review
- Progress indicator (50% complete)
- Conductor notification prompt
- Continue to Situation 2 button

### 5. Final Completion (`/completion`)
- Complete experiment summary
- Both situations data
- Information level order visualization
- Total duration
- All selections displayed

## Data Collection

### Automatically Tracked Per Participant

```typescript
{
  participantId: "P-1234567890-abc123",
  culture: "iranian" | "iraqi",
  decisionStages: "combined" | "sequential",
  
  situation1: {
    situationNumber: 1,
    infoLevel: "high" | "low",
    startTime: Date,
    endTime: Date,
    selections: {
      packageId?: string,  // for combined
      flightId?: string,   // for sequential
      hotelId?: string     // for sequential
    }
  },
  
  situation2: {
    situationNumber: 2,
    infoLevel: "high" | "low",
    startTime: Date,
    endTime: Date,
    selections: {
      packageId?: string,  // for combined
      flightId?: string,   // for sequential
      hotelId?: string     // for sequential
    }
  },
  
  completedAt: Date
}
```

## Decision Process Types

### Combined (Previously "Single Stage")
- All flight+hotel packages displayed together
- One selection required
- Total price shown with potential discounts
- Visual package cards with bundled information

### Sequential (Previously "Two Steps")
- Step 1: Select flight from available options
- Step 2: Select hotel from available options
- Separate prices, combined total at confirmation
- Cannot go back to flights after hotel selection confirmed

## Information Levels

### High Information
Displays:
- Flight/Hotel names and logos
- All prices and pricing details
- Star ratings
- User ratings (1-5) and review counts
- Detailed features list
- Amenities list
- Cancellation policies
- Distance from airport
- Room types and details

### Low Information
Displays:
- Flight/Hotel names (text only)
- Basic times and dates
- Locations (cities, airports)
- Prices (essential only)
- Star ratings for hotels
- Duration and nights

## Advantages of This Design

### Scientific Benefits

1. **Within-Subjects Control**: Each participant serves as their own control for information level effects
2. **Counterbalancing**: Randomized order prevents order effects
3. **Increased Statistical Power**: More observations per participant
4. **Individual Differences**: Can analyze within-person changes

### Practical Benefits

1. **Fewer Participants Needed**: 48 participants yield 96 observations (2 per person)
2. **Direct Comparison**: Can directly compare high vs. low info within same person
3. **Richer Data**: Captures individual response patterns
4. **Better Cost-Efficiency**: More data per recruitment effort

## Experimental Hypotheses

### Main Effects

**H1**: Information level affects cognitive load
- H1a: High information increases cognitive load
- H1b: Low information decreases cognitive load

**H2**: Decision process affects decision time
- H2a: Combined process is faster
- H2b: Sequential process allows more careful evaluation

**H3**: Cultural differences exist in information preferences
- H3a: Iranian participants show different patterns than Iraqi
- H3b: Culture interacts with information level

### Interaction Effects

**H4**: Culture × Decision Process interaction
**H5**: Information Level × Decision Process interaction
**H6**: Culture × Information Level interaction

## Researcher Workflow

### Pre-Session Preparation

1. **Assign participant to condition**:
   - Determine culture (Iranian/Iraqi)
   - Determine decision process (Combined/Sequential)
   - Use balanced assignment to maintain equal groups

2. **Setup equipment**:
   - Eye-tracking device calibrated
   - Screen recording ready
   - Browser open to experiment URL

3. **Generate experiment URL**:
   ```
   http://localhost:3000/?culture=[iranian|iraqi]&stages=[combined|sequential]
   ```

### During Session

1. **Situation 1**:
   - Participant reads onboarding
   - Completes first booking task
   - Eye-tracking records throughout
   - Reaches intermediate thank-you page

2. **Break Point**:
   - Participant notifies researcher
   - Researcher can check eye-tracking data
   - Make any necessary adjustments
   - Participant continues when ready

3. **Situation 2**:
   - Participant reads second onboarding
   - Completes second booking task
   - Eye-tracking continues recording
   - Reaches final completion page

4. **Data Export**:
   - Note participant ID
   - Record session data from completion page
   - Save eye-tracking files
   - Label with participant ID

### Post-Session

1. Export eye-tracking data
2. Match with session data
3. Label files appropriately
4. Backup data

## Analysis Considerations

### Dependent Variables

**Behavioral**:
- Decision time (per situation)
- Number of options viewed
- Selection patterns

**Eye-Tracking**:
- Fixation duration on AOIs
- Saccade patterns
- Pupil diameter changes
- Gaze dwell time on prices vs. features

**Self-Report** (if added):
- Cognitive load (NASA-TLX)
- Satisfaction (SUS/CSAT)
- Confidence in decision

### Statistical Analyses

**Within-Subjects**:
- Paired t-tests (high vs. low info)
- Repeated measures ANOVA

**Between-Subjects**:
- Independent t-tests (culture, decision process)
- Two-way ANOVA

**Mixed Design**:
- Mixed ANOVA (between × within factors)
- Interaction analyses

## URL Configuration Examples

### Iranian Participants

```bash
# Iranian, Combined process
http://localhost:3000/?culture=iranian&stages=combined

# Iranian, Sequential process
http://localhost:3000/?culture=iraqi&stages=sequential
```

### Iraqi Participants

```bash
# Iraqi, Combined process
http://localhost:3000/?culture=iraqi&stages=combined

# Iraqi, Sequential process
http://localhost:3000/?culture=iraqi&stages=sequential
```

## Important Notes

### For Researchers

1. **Balance Assignment**: Manually track condition assignment to ensure equal distribution
2. **Document Order**: Record which info level came first for each participant
3. **Monitor Breaks**: The intermediate page is a natural break point - use it for equipment checks
4. **Data Backup**: Export data after each participant immediately

### For Participants

1. **Two Tasks**: Participants complete TWO booking scenarios
2. **Natural Flow**: Each task is independent - treat them separately
3. **No Right Answers**: Emphasize there are no correct choices
4. **Notify Conductor**: Remind them to notify researcher at intermediate page

## Technical Implementation

### Key Components

- `use-experiment-condition.ts`: Manages condition assignment and info level randomization
- `use-experiment-session.ts`: Tracks both situations independently
- `CombinedBooking.vue`: Combined booking flow
- `SequentialBooking.vue`: Sequential booking flow
- Onboarding pages: Prepare participants for each situation
- Intermediate thank-you: Natural break between situations

### State Management

- Condition stored in global state
- Session data persistent across both situations
- Each situation tracked independently
- Automatic routing based on completion status

## Troubleshooting

### Issue: Participant skipped situation 1
**Solution**: Cannot happen - flow enforces sequence

### Issue: Wrong information level showing
**Solution**: Check condition initialization, verify randomization

### Issue: Participant wants to go back to situation 1
**Solution**: Not supported - explain it's by design

### Issue: Data not showing on completion page
**Solution**: Check that both situations completed, verify session state

## Future Enhancements

Possible additions:
- Post-situation questionnaires
- Attention check questions
- Backend database storage
- Real-time data export
- Admin dashboard for monitoring

---

**Version**: 2.0.0 (Mixed Design)  
**Last Updated**: October 2025  
**Design Type**: Mixed Factorial (2×2 Between × 2 Within)

