# Experiment Execution Guide

## Pre-Experiment Setup

### 1. Technical Preparation

```bash
# Ensure the application is built and ready
npm run build

# Start the production server
npm run preview
```

Or for local development:

```bash
npm run dev
```

### 2. Eye-Tracking Equipment Setup

1. Calibrate eye-tracking device
2. Position participant comfortably
3. Adjust monitor height and distance
4. Configure screen recording
5. Test calibration accuracy

### 3. Participant Briefing

Provide participants with:
- Study overview (avoid mentioning specific hypotheses)
- Time estimate (5-7 minutes)
- Consent information
- Privacy assurance

## Experiment Execution Protocol

### Session Flow

#### Phase 1: Welcome & Assignment (1 minute)
1. Participant opens application
2. Reads welcome screen
3. Selects their culture (Iranian/Iraqi)
4. System automatically assigns experimental condition
5. Session begins

#### Phase 2: Booking Task (4-6 minutes)
**Single-Stage Condition:**
- Participant browses combined packages
- Reviews flight and hotel information together
- Selects preferred package
- Confirms selection

**Sequential Condition:**
- Step 1: Participant reviews and selects flight
- Step 2: Participant reviews and selects hotel
- Confirms complete booking

#### Phase 3: Completion (1 minute)
- Participant views session summary
- Reviews their selections
- Session data is displayed

## Data Collection Checklist

### During Session
- [ ] Eye-tracking device recording
- [ ] Screen recording active
- [ ] Participant ID generated
- [ ] Experimental condition assigned
- [ ] Start timestamp recorded

### Post-Session
- [ ] End timestamp recorded
- [ ] Selection data saved
- [ ] Session duration calculated
- [ ] Eye-tracking data exported
- [ ] Screen recording saved

### Session Data to Record

```typescript
{
  participantId: "P-1234567890-abc123",
  culture: "iranian" | "iraqi",
  condition: {
    infoLevel: "high" | "low",
    decisionStages: "single" | "sequential"
  },
  startTime: "2025-10-27T10:30:00.000Z",
  endTime: "2025-10-27T10:36:45.000Z",
  duration: 405, // seconds
  selections: {
    flightId?: "FL001",
    hotelId?: "HT003",
    packageId?: "PKG-FL001-HT003"
  }
}
```

## Experimental Conditions

### Condition 1: High Info + Single Stage
- **What participants see**: Complete packages with full details
- **Information shown**: Ratings, reviews, features, amenities, policies
- **Decision process**: One selection from all packages
- **Expected behavior**: Thorough comparison, longer decision time

### Condition 2: High Info + Sequential
- **What participants see**: Full flight details, then full hotel details
- **Information shown**: Ratings, reviews, features, amenities, policies
- **Decision process**: Two-stage selection
- **Expected behavior**: Sequential evaluation, possibly faster per stage

### Condition 3: Low Info + Single Stage
- **What participants see**: Basic package information only
- **Information shown**: Names, prices, times, basic logistics
- **Decision process**: One selection from all packages
- **Expected behavior**: Price-driven decisions, faster overall

### Condition 4: Low Info + Sequential
- **What participants see**: Basic flight info, then basic hotel info
- **Information shown**: Names, prices, times, basic logistics
- **Decision process**: Two-stage selection
- **Expected behavior**: Simplified comparison, quickest decisions

## Participant Distribution

### Target Sample (N=48)

| Culture | High-Single | High-Sequential | Low-Single | Low-Sequential | Total |
|---------|-------------|-----------------|------------|----------------|-------|
| Iranian | 6           | 6               | 6          | 6              | 24    |
| Iraqi   | 6           | 6               | 6          | 6              | 24    |
| **Total** | **12**    | **12**          | **12**     | **12**         | **48** |

### Randomization
- System automatically assigns conditions
- True random assignment
- No manual intervention required
- Equal probability across all conditions

## Troubleshooting

### Common Issues

**Issue**: Participant assigned wrong culture
- **Solution**: Restart session, have participant select correct culture

**Issue**: Eye-tracking calibration failed
- **Solution**: Recalibrate before starting experiment, do not proceed if calibration poor

**Issue**: Browser compatibility problems
- **Solution**: Use Chrome or Edge browsers (recommended), ensure JavaScript enabled

**Issue**: Participant wants to change selection
- **Solution**: This is part of the experiment; encourage them to confirm only when satisfied

**Issue**: System crash or connection lost
- **Solution**: Session data may be lost; restart with new participant ID

## Data Analysis Preparation

### Variables to Extract

**Independent Variables:**
- Culture (Iranian/Iraqi)
- Information Level (High/Low)
- Decision Stages (Single/Sequential)

**Dependent Variables:**
- Decision time (total duration in seconds)
- Cognitive load indicators (from eye-tracking: fixation duration, saccade frequency, pupil diameter)
- Selection patterns (price sensitivity, feature importance)
- Completion rate

**Eye-Tracking Metrics:**
- Fixation count on Areas of Interest (AOIs)
- Gaze dwell time on price vs. features
- Scan path patterns
- Pupil diameter changes
- Number of comparisons made

### Areas of Interest (AOIs) to Define

For eye-tracking analysis, mark these regions:
1. **Price information**
2. **Flight times/dates**
3. **Hotel names/locations**
4. **Ratings/reviews** (high-info only)
5. **Features/amenities** (high-info only)
6. **Action buttons** (select/confirm)

## Quality Control

### Pre-Session Checks
- [ ] Application loading correctly
- [ ] All data displaying properly
- [ ] Random assignment working
- [ ] Eye-tracker calibrated and recording
- [ ] Participant understands task

### During Session
- [ ] Monitor eye-tracker data quality
- [ ] Ensure participant engagement
- [ ] No external interruptions
- [ ] Proper seating posture maintained

### Post-Session
- [ ] Data saved successfully
- [ ] Recording files named correctly
- [ ] Participant debriefed
- [ ] Notes on any anomalies recorded

## Ethics & Consent

### Before Starting
- Explain research purpose (general terms)
- Obtain informed consent
- Assure anonymity and data security
- Explain right to withdraw

### After Completion
- Thank participant
- Provide opportunity for questions
- Explain next steps in research
- Ensure contact information exchanged

## Timeline Per Participant

| Phase | Duration | Notes |
|-------|----------|-------|
| Setup & Consent | 3-5 min | Equipment calibration included |
| Experiment Task | 5-7 min | Varies by condition |
| Debrief | 2-3 min | Questions and thanks |
| **Total** | **10-15 min** | Per participant |

## Data Backup

### Immediate Backup
- Copy eye-tracking files after each session
- Export session data to CSV/JSON
- Save screen recordings to backup drive

### Regular Backup
- Daily backup to external drive
- Weekly cloud backup
- Maintain data log spreadsheet

## Contact Information

**Technical Issues**: [Your contact]  
**Research Questions**: [PI contact]  
**Ethics Committee**: [Committee contact]

---

**Good luck with your experiment!** 🎯

