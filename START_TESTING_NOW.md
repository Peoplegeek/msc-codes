# 🚀 Quick Start: Testing Pupil Integration NOW

## Current Status

✅ **Server is running** at http://localhost:3000  
⏳ **Waiting for:** Pupil Capture setup

---

## Step-by-Step Testing (15 minutes)

### STEP 1: Install Pupil Capture (5 min)

**Download Pupil Capture:**

🔗 **https://github.com/pupil-labs/pupil/releases/latest**

**For macOS:**
1. Download the `.dmg` file (e.g., `Pupil_Capture_v3.5.1_macOS.dmg`)
2. Open the `.dmg` and drag to Applications
3. Open Pupil Capture from Applications
4. **Allow permissions** when macOS asks (Camera, Microphone, Accessibility)

**Note:** It will work even without eye tracker hardware for testing!

---

### STEP 2: Configure Pupil Capture (2 min)

1. **Launch Pupil Capture**
2. In the main window, look for **Plugin Manager** (usually on the right side)
3. Find **"Pupil Remote"** plugin
4. Make sure it's **enabled** (should be green/active)
5. You should see in the status: **"Bound to tcp://127.0.0.1:50020"**

✅ **Pupil Capture is ready!**

---

### STEP 3: Test the Connection (1 min)

**Open a new terminal** and run:

```bash
cd /Users/peoplegeek/Documents/ICSS/MSc/codes
node test-pupil-connection.js
```

**Expected output:**

```
🔍 Testing Pupil Labs connection...

📡 Connecting to Pupil Remote (tcp://127.0.0.1:50020)...
⏰ Requesting time sync...
✅ SUCCESS! Connection established

📊 Results:
   Pupil Time:   1234567.890123 seconds
   System Time:  1234565.123456 seconds
   Offset:       2.766667 seconds
   Offset (ms):  2766.67 ms

🎉 Pupil Labs integration is working correctly!
✨ You can now run the experiment with eye tracking enabled.
```

If you see this → **Integration is working!** 🎉

---

### STEP 4: Test the Web App (5 min)

**Open your browser to:** http://localhost:3000

#### Test Sequence:

1. **Configuration Page**
   - Click "🇮🇷 Iranian"
   - Click "Combined (Single Page)"
   - Click "Initialize Experiment"

2. **Watch Server Console** - You should see:
   ```
   Connected to Pupil Remote
   Pupil Time: XXXXX.XXX
   System Time: XXXXX.XXX
   Time Offset (s): X.XXX
   ```

3. **Continue Through Experiment:**
   - Click "Continue to Onboarding"
   - Click "Start Situation 1" (in Farsi/Arabic)
   
4. **On Booking Page:**
   - **Scroll up and down** → Check console for scroll events
   - **Click on a package card** → Check for selection event
   - **Click a different package** → Check for changed selection
   - **Click "Confirm Booking"** → Check for confirmation

5. **Server Console Should Show:**
   ```
   [Event] page_enter: index_configuration
   [Event] culture_selected: iranian
   [Event] decision_stages_selected: combined
   [Event] experiment_initialize
   [Event] page_exit: index_configuration
   [Event] page_enter: onboarding_situation_1
   [Event] situation_start: 1
   [Event] page_enter: booking
   [Event] scroll_start
   [Event] scroll_progress
   [Event] scroll_end
   [Event] selection_made: package PKG-...
   [Event] selection_made: package PKG-... (changed)
   [Event] booking_confirmed
   [Event] situation_end: 1
   ```

---

### STEP 5: Verify in Pupil Capture (2 min)

**OPTIONAL but recommended:**

1. In Pupil Capture, click **"R"** to start recording
2. Go through steps 1-4 above again
3. Click **"R"** to stop recording
4. Open the recording in **Pupil Player**
5. Go to **Annotations** tab
6. You should see all your events with timestamps!

---

## Troubleshooting

### ❌ "Connection failed" in test script

**Fix:**
1. Make sure Pupil Capture is running
2. Check Plugin Manager → "Pupil Remote" is enabled
3. Restart Pupil Capture
4. Run test again

### ❌ No events in server console

**Fix:**
1. Check browser console for errors (F12)
2. Refresh the page
3. Check server is running (http://localhost:3000 loads)

### ❌ Port 50020 already in use

**Fix:**
```bash
# Find what's using the port
lsof -i :50020

# Kill it if necessary
kill -9 <PID>

# Restart Pupil Capture
```

---

## What to Check

### ✅ Success Indicators:

1. **Test script** shows ✅ SUCCESS
2. **Server console** shows "Connected to Pupil Remote"
3. **Events appear** in server console during interaction
4. **No errors** in browser console
5. **Smooth scrolling** (no lag)

### 📊 Expected Event Count:

For a complete session (both situations):
- **Minimum:** ~50 events
- **Typical:** ~100-200 events
- **Per scroll:** 10-20 events (start + progress + end)

---

## Current Setup Summary

| Component | Status | URL/Port |
|-----------|--------|----------|
| Experiment Server | ✅ Running | http://localhost:3000 |
| Pupil Capture | ⏳ Setup needed | Port 50020 |
| Integration Code | ✅ Ready | All tracking implemented |
| Test Script | ✅ Ready | `test-pupil-connection.js` |

---

## Quick Test Commands

```bash
# Terminal 1: Check server (already running)
# Server is at http://localhost:3000

# Terminal 2: Test Pupil connection
cd /Users/peoplegeek/Documents/ICSS/MSc/codes
node test-pupil-connection.js

# Terminal 3: Monitor server logs (optional)
tail -f /Users/peoplegeek/.cursor/projects/*/terminals/3.txt
```

---

## What Each Component Does

### 🖥️ **Experiment Server (Nuxt)**
- Serves the web application
- Forwards events to Pupil via API
- Handles time synchronization

### 👁️ **Pupil Capture**
- Receives annotations from server
- Tracks eye movements (if hardware connected)
- Records data for analysis

### 🔌 **Integration (ZeroMQ)**
- Real-time communication
- MessagePack data encoding
- Time-synchronized events

---

## Next Steps After Testing

Once everything works:

1. **Run a full mock session** (5-7 min)
2. **Record in Pupil Capture** (optional)
3. **Export annotations** from Pupil Player
4. **Verify data quality**
5. **Ready for real participants!** 🎉

---

## Need Help?

See detailed documentation:
- `TESTING_GUIDE.md` - Comprehensive testing procedures
- `PUPIL_INTEGRATION_GUIDE.md` - Full technical documentation
- `PUPIL_QUICK_START.md` - Researcher quick reference

---

**Ready to test?** Follow steps 1-4 above! 🚀

