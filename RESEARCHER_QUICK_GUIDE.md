# Researcher Quick Reference Guide

## 🚀 Quick Start

### Starting a Session

1. **Determine participant assignment**:
   - Culture: Iranian or Iraqi
   - Decision Process: Combined or Sequential

2. **Open experiment URL**:
   ```
   http://localhost:3000/?culture=[iranian|iraqi]&stages=[combined|sequential]
   ```

3. **Examples**:
   ```
   Iranian + Combined:    http://localhost:3000/?culture=iranian&stages=combined
   Iranian + Sequential:  http://localhost:3000/?culture=iranian&stages=sequential
   Iraqi + Combined:      http://localhost:3000/?culture=iraqi&stages=combined
   Iraqi + Sequential:    http://localhost:3000/?culture=iraqi&stages=sequential
   ```

## 📋 Session Checklist

### Pre-Session (5 minutes)
- [ ] Eye-tracker calibrated
- [ ] Screen recording started
- [ ] Participant briefed
- [ ] Consent obtained
- [ ] URL opened with correct parameters

### Situation 1 (~5 minutes)
- [ ] Participant reads onboarding
- [ ] Eye-tracking recording
- [ ] Participant completes booking
- [ ] Reaches intermediate thank-you page
- [ ] **STOP HERE - Check with participant**

### Break Point (1-2 minutes)
- [ ] Participant notifies you
- [ ] Check eye-tracking data quality
- [ ] Ask if participant has questions
- [ ] Ready to continue

### Situation 2 (~5 minutes)
- [ ] Participant reads second onboarding
- [ ] Eye-tracking continues
- [ ] Participant completes second booking
- [ ] Reaches final completion page

### Post-Session (2 minutes)
- [ ] Note Participant ID from completion page
- [ ] Stop screen recording
- [ ] Export eye-tracking data
- [ ] Label files with participant ID
- [ ] Thank participant
- [ ] Backup data immediately

## ⏱️ Timing

- **Total Time**: ~15-20 minutes per participant
  - Setup: 5 min
  - Situation 1: 5 min
  - Break: 1-2 min
  - Situation 2: 5 min
  - Wrap-up: 2 min

## 📊 Condition Assignment

### Maintain Balance

Track your assignments to ensure equal distribution:

| Condition | Target | Current |
|-----------|--------|---------|
| Iranian + Combined | 12 | ___ |
| Iranian + Sequential | 12 | ___ |
| Iraqi + Combined | 12 | ___ |
| Iraqi + Sequential | 12 | ___ |

## 🎯 What Each Condition Means

### Combined Process
- Participant sees complete packages (flight + hotel together)
- One selection from all options
- Faster, simpler decision

### Sequential Process
- Step 1: Choose flight
- Step 2: Choose hotel
- Two separate selections
- More deliberate decision

### Information Levels (Randomized)
- **High**: Detailed info, ratings, reviews, amenities
- **Low**: Basic info, names, prices, times only
- **Order**: Automatically randomized by system
  - 50% get High → Low
  - 50% get Low → High

## 📝 Data to Record

### From Completion Page
- Participant ID (e.g., `P-1234567890-abc123`)
- Culture
- Decision Process
- Information order (High→Low or Low→High)
- Situation 1 duration
- Situation 2 duration
- Selections from both situations

### From Eye-Tracking
- Fixation data
- Saccade patterns
- Pupil diameter
- Gaze paths
- AOI dwell times

## 🔍 Monitoring Tips

### Good Signs
- Participant reading information carefully
- Natural mouse movements
- Reasonable decision time (2-5 minutes per situation)
- Smooth eye-tracking calibration

### Red Flags
- Rushing through (< 1 minute)
- Not reading information
- Random clicking
- Poor eye-tracking calibration
- Technical issues

## ⚠️ Common Issues & Solutions

| Issue | Solution |
|-------|----------|
| Eye-tracker not calibrating | Adjust participant position, retry calibration |
| Wrong URL parameters | Close and reopen with correct URL |
| Participant confused | Refer to onboarding instructions, don't give hints |
| System crashed | Restart, assign new participant ID |
| Wants to change selection | Not possible once confirmed - by design |

## 💾 File Naming Convention

```
P-[ParticipantID]_[Culture]_[Process]_[Date]

Examples:
P-1234567890-abc123_iranian_combined_2025-10-27
P-1234567890-abc123_iraqi_sequential_2025-10-27
```

## 📂 Data Organization

```
data/
├── participant-logs/
│   ├── P-001_iranian_combined.json
│   ├── P-002_iraqi_sequential.json
│   └── ...
├── eye-tracking/
│   ├── P-001_situation1.csv
│   ├── P-001_situation2.csv
│   └── ...
└── screen-recordings/
    ├── P-001_situation1.mp4
    ├── P-001_situation2.mp4
    └── ...
```

## 🗣️ Key Phrases

### Briefing
"You'll complete two booking tasks. Take your time and choose as you would in real life. There are no right or wrong answers. Your eye movements will be tracked."

### At Intermediate Page
"Great! You've completed the first task. Please let me know you're at this page. Take a moment to rest before continuing."

### At Completion
"Thank you for completing both tasks! Your data has been recorded. Do you have any questions about the study?"

## 📊 Expected Patterns

### High Information Condition
- Longer fixation durations
- More AOI comparisons
- Longer decision times
- More thorough information processing

### Low Information Condition
- Faster decisions
- Fewer fixations
- More price-focused gaze
- Simpler comparison patterns

### Combined Process
- Broader visual scanning
- Package-to-package comparisons
- Holistic evaluation

### Sequential Process
- More focused attention per step
- Within-category comparisons
- Step-by-step evaluation

## 🎓 Tips for Success

1. **Stay Neutral**: Don't guide participant choices
2. **Document Everything**: Note any unusual behavior
3. **Check Equipment**: Verify recording after each session
4. **Backup Immediately**: Don't wait until end of day
5. **Maintain Consistency**: Use same procedures for all participants
6. **Respect Time**: Keep sessions on schedule
7. **Be Patient**: Some participants need more time
8. **Answer Questions**: But avoid influencing decisions

## 🆘 Emergency Contacts

**Technical Issues**: [Your contact]  
**PI for Questions**: [PI contact]  
**IT Support**: [IT contact]

## 📱 Quick Links

- **Experiment**: http://localhost:3000
- **Data folder**: [Path to data folder]
- **Backup drive**: [Path to backup]
- **Analysis scripts**: [Path to scripts]

---

**Print this guide and keep it handy during data collection!**

Good luck with your experiment! 🎯

