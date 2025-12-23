# Quick Start: Pupil Eye Tracker with Experiment

## Pre-Session Setup (5 minutes)

### 1. Start Pupil Capture
```bash
# Open Pupil Capture application
pupil_capture
```

### 2. Verify Network API
- In Pupil Capture, check that **"Pupil Remote"** plugin is loaded
- Default port: `50020` ✓
- Status should show: "Bound to tcp://127.0.0.1:50020"

### 3. Start Experiment Server
```bash
cd /path/to/experiment
npm run dev
# OR for production:
npm run build && npm run preview
```

Look for this in console:
```
Connected to Pupil Remote
Pupil Time: 1234567.890
System Time: 1234565.123
Time Offset (s): 2.767
```

## Session Protocol (Per Participant)

### Step 1: Prepare Participant
- [ ] Seat participant comfortably
- [ ] Adjust eye tracker position
- [ ] Explain the study (avoid mentioning specifics about tracking)

### Step 2: Calibrate Eye Tracker
- [ ] Run Pupil's calibration routine
- [ ] Verify accuracy (< 1° error)
- [ ] Note: Recalibrate if needed during session

### Step 3: Start Recording
- [ ] In Pupil Capture: Click **"R"** to start recording
- [ ] Recording indicator should be **RED**
- [ ] Note the recording name/timestamp

### Step 4: Run Experiment
- [ ] Open browser to experiment URL (e.g., `http://localhost:3000`)
- [ ] Participant completes configuration:
  - Selects culture (Iranian/Iraqi)
  - System assigns condition automatically
  - Clicks "Initialize Experiment"
- [ ] Participant proceeds through:
  - Situation 1 Onboarding
  - Situation 1 Booking
  - Intermediate Page
  - Situation 2 Onboarding  
  - Situation 2 Booking
  - Completion Page
- [ ] **DO NOT INTERFERE** - Let participant work naturally

### Step 5: Stop Recording
- [ ] In Pupil Capture: Click **"R"** to stop recording
- [ ] Wait for recording to save (indicator turns gray)
- [ ] Note participant ID from completion screen

## What Gets Tracked Automatically

### Every Page:
- ✅ Page enter/exit times
- ✅ Dwell duration on each page

### Scrolling (Throughout):
- ✅ Scroll start/progress/end
- ✅ Direction, speed, position, percentage

### Configuration Page:
- ✅ Culture selection
- ✅ Decision process selection
- ✅ Experiment initialization

### Onboarding Pages:
- ✅ Situation start timestamps
- ✅ Button clicks

### Booking Pages:
- ✅ Card selections (flight/hotel/package)
- ✅ Selection changes (indecision)
- ✅ Confirmation
- ✅ Step transitions (sequential only)
- ✅ Back navigation (sequential only)
- ✅ Situation end timestamps

### Completion:
- ✅ Final summary data
- ✅ Total duration
- ✅ All selections recorded

## Post-Session Checks

### Immediate:
- [ ] Recording saved successfully
- [ ] Participant ID recorded
- [ ] Check browser console for errors (if any)

### Later (Analysis):
- [ ] Open recording in Pupil Player
- [ ] Verify annotations are present:
  - Go to **Annotations** tab
  - Should see many events with labels like:
    - `page_enter`
    - `selection_made`
    - `scroll_start`
    - `booking_confirmed`
    - etc.
- [ ] Export annotations and eye-tracking data together

## Troubleshooting

### "Failed to connect to Pupil"
**Fix:**
1. Verify Pupil Capture is running
2. Check Network API plugin is enabled
3. Restart experiment server

### "No annotations in Pupil Player"
**Fix:**
1. Verify recording was active during session
2. Check server console showed "Connected to Pupil Remote"
3. Verify time offset was calculated

### "Experiment doesn't load"
**Fix:**
1. Check server is running (`npm run dev`)
2. Verify port 3000 is accessible
3. Clear browser cache
4. Check browser console for errors

## Data Collection Checklist

### Pre-Experiment:
- [ ] Pupil Capture running
- [ ] Network API enabled (port 50020)
- [ ] Experiment server running
- [ ] Time sync successful
- [ ] Eye tracker calibrated

### During Experiment:
- [ ] Recording active (RED indicator)
- [ ] Participant working naturally
- [ ] No interruptions
- [ ] No calibration drift

### Post-Experiment:
- [ ] Recording saved
- [ ] Participant ID noted
- [ ] Annotations verified in Pupil Player
- [ ] Eye-tracking data exported

## Expected Data

### For Each Participant:
- **Pupil Recording** (~5-7 minutes)
- **Annotations** (~100-200 events)
- **Session Data** (on completion screen):
  - Participant ID
  - Culture
  - Decision process
  - Both situation selections
  - Both situation durations
  - Total duration

## Quick Reference: Event Types

| Event | When | What |
|-------|------|------|
| `page_enter` | Page loads | Marks page visit start |
| `page_exit` | Page unloads | Marks page visit end + dwell time |
| `scroll_start` | Scroll begins | Initial scroll position |
| `scroll_progress` | While scrolling | Direction, speed, position |
| `scroll_end` | Scroll stops | Final position, total movement |
| `selection_made` | Item selected | Full item details + price |
| `booking_confirmed` | Confirm clicked | Final selections + total price |
| `situation_start` | Task begins | Situation number, timestamp |
| `situation_end` | Task ends | Situation duration |

## Data Analysis Tips

### Link Annotations to Gaze:
1. Export annotations from Pupil Player (CSV)
2. Export gaze data (CSV)
3. Merge by `timestamp`
4. Analyze correlations:
   - `scroll_start` → Gaze shifts down?
   - `selection_made` → What was user looking at?
   - `situation_end` → Total fixations in AOIs?

### Define AOIs:
- Use Pupil Player's AOI tool
- Define for each card type
- Export AOI fixation data
- Cross-reference with annotations

---

**Need Help?** 
- See `PUPIL_INTEGRATION_GUIDE.md` for full documentation
- See `PUPIL_IMPLEMENTATION_SUMMARY.md` for technical details

**Ready to Start:** ✅ All systems integrated and functional

