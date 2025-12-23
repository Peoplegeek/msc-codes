# Pupil Labs Integration Testing Guide

## Step 1: Install Pupil Capture

### For macOS (M1/M2 or Intel):

```bash
# Download Pupil Capture from official website
# Visit: https://github.com/pupil-labs/pupil/releases

# Download the latest macOS release (.dmg file)
# For example: Pupil_Capture_v3.5.1_macOS.dmg

# Install by opening the .dmg and dragging to Applications
```

**Direct Download Link:**
https://github.com/pupil-labs/pupil/releases/latest

**Choose:**
- For M1/M2 Macs: Download the ARM version if available, or use Rosetta with Intel version
- For Intel Macs: Download the standard macOS version

### Alternative: Using Homebrew (if available)

```bash
# Check if available via homebrew cask
brew search pupil
```

## Step 2: Start Pupil Capture (Development Mode)

Since you don't have the actual eye tracker hardware, we'll run Pupil Capture in **development/testing mode**:

```bash
# Open Pupil Capture application
# It will start even without eye tracker hardware connected
```

### Enable Network API Plugin:

1. **Launch Pupil Capture**
2. In the **Plugin Manager**, ensure **"Pupil Remote"** plugin is enabled
3. You should see: `"Bound to tcp://127.0.0.1:50020"`
4. The plugin status should be **green**

## Step 3: Verify Server is Running

Check that the experiment server started successfully:

```bash
# The server should be running at http://localhost:3000
# Check terminal output for:
```

Expected output:
```
✔ Nuxt DevTools is enabled
✔ Vite client built in XXXms
✔ Vite server built in XXXms
  > Local:    http://localhost:3000/
```

## Step 4: Testing Procedure

### Test 1: Basic Connection Test

**Open a new terminal** and run:

```bash
cd /Users/peoplegeek/Documents/ICSS/MSc/codes

# Test the Pupil connection directly
node -e "
const zmq = require('zeromq');
const sock = new zmq.Request();

async function test() {
  sock.connect('tcp://127.0.0.1:50020');
  await sock.send('T');
  const [msg] = await sock.receive();
  console.log('✅ Pupil Time:', msg.toString());
  process.exit(0);
}

test().catch(err => {
  console.error('❌ Connection failed:', err.message);
  process.exit(1);
});
"
```

**Expected output:**
```
✅ Pupil Time: 1234567.890123
```

### Test 2: Server Connection Test

**With Pupil Capture running**, check server console:

1. Server should automatically connect on first API call
2. Look for in server terminal:
   ```
   Connected to Pupil Remote
   Pupil Time: XXXXX.XXX
   System Time: XXXXX.XXX
   Time Offset (s): X.XXX
   ```

### Test 3: Full Integration Test

**Open browser to:** `http://localhost:3000`

#### Checklist:

1. **Configuration Page**
   - [ ] Select culture (Iranian or Iraqi)
   - [ ] Select decision stages (Combined or Sequential)
   - [ ] Click "Initialize Experiment"
   - [ ] Check server console for event: `page_enter` → `culture_selected` → `decision_stages_selected` → `experiment_initialize`

2. **Onboarding Page**
   - [ ] Click "Start Situation 1"
   - [ ] Check for: `situation_start` event in server console

3. **Booking Page**
   - [ ] **Scroll the page** (should see in console):
     - `scroll_start`
     - `scroll_progress` (multiple)
     - `scroll_end`
   - [ ] **Click on a card** (should see):
     - `selection_made` with full item details
   - [ ] **Click confirm** (should see):
     - `booking_confirmed`
     - `situation_end`

4. **Check Pupil Capture**
   - [ ] Go to Pupil Capture window
   - [ ] Check if annotations are being received
   - [ ] You should see event markers appearing

### Test 4: Verify Annotation Data

In **Pupil Capture**, if recording was active:

1. Stop recording (if you started one)
2. Open the recording in **Pupil Player**
3. Go to **Annotations** tab
4. Verify annotations are present with labels:
   - `page_enter`
   - `selection_made`
   - `scroll_start`
   - etc.

## Step 5: Detailed Testing Script

Run this comprehensive test by going through the entire experiment:

### Full Flow Test:

```
1. Start Pupil Capture → Enable recording
2. Open http://localhost:3000
3. Select "Iranian" culture
4. Select "Combined" decision stages
5. Click "Initialize Experiment"
6. Click "Continue to Onboarding"
7. Read situation 1 instructions
8. Click "Start Situation 1"
9. Scroll through packages
10. Click on a package (change selection 2-3 times)
11. Scroll more
12. Click "Confirm Booking"
13. Click "Continue to Situation 2"
14. Repeat for situation 2
15. Reach completion page
16. Stop Pupil recording
```

### Expected Event Sequence (minimum):

```
1. page_enter (index_configuration)
2. culture_selected (iranian)
3. decision_stages_selected (combined)
4. experiment_initialize
5. page_exit (index_configuration)
6. page_enter (onboarding_situation_1)
7. situation_start (1)
8. page_exit (onboarding_situation_1)
9. page_enter (booking)
10. scroll_start
11. scroll_progress (multiple)
12. scroll_end
13. selection_made (first selection)
14. selection_made (second selection - changed)
15. booking_confirmed
16. situation_end (1)
17. page_exit (booking)
18. page_enter (thank_you_intermediate)
... (continues for situation 2)
```

**Total expected events:** ~100-200 events per complete session

## Troubleshooting

### Issue: "Failed to connect to Pupil"

**Check:**
1. Pupil Capture is running
2. Network API plugin is enabled
3. Port 50020 is not blocked by firewall
4. No other application is using port 50020

**Solution:**
```bash
# Check if port is in use
lsof -i :50020

# If another process is using it, kill it:
kill -9 <PID>
```

### Issue: "Module not found: zeromq"

**Solution:**
```bash
cd /Users/peoplegeek/Documents/ICSS/MSc/codes
npm install
```

### Issue: No events in server console

**Check:**
1. Browser console for errors
2. Network tab for failed API calls to `/api/pupil/event`
3. Server terminal for error messages

**Debug:**
```bash
# In browser console, manually send test event:
fetch('/api/pupil/event', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    label: 'test_event',
    data: { test: true }
  })
}).then(r => r.json()).then(console.log)
```

Expected response:
```json
{
  "success": true,
  "pupil_reply": "..." 
}
```

### Issue: Server won't start

**Check permissions:**
```bash
# Make sure you have permissions
ls -la /Users/peoplegeek/Documents/ICSS/MSc/codes

# If needed, fix permissions
chmod -R u+rw /Users/peoplegeek/Documents/ICSS/MSc/codes
```

## Verification Checklist

After testing, verify:

- [ ] Server starts without errors
- [ ] Pupil Capture shows "Bound to tcp://127.0.0.1:50020"
- [ ] Server console shows "Connected to Pupil Remote" on first event
- [ ] Browser console has no errors
- [ ] Scroll events are logged in server console
- [ ] Selection events include full item details
- [ ] All page transitions are tracked
- [ ] Pupil Capture receives annotations (if recording)

## Performance Check

Monitor during testing:

1. **Server Response Time:**
   - Events should send in < 50ms
   - No blocking of UI

2. **Scroll Performance:**
   - Smooth scrolling (no lag)
   - Events throttled appropriately

3. **Memory Usage:**
   - Server memory stable
   - No memory leaks over time

## Success Criteria

✅ **Integration is working correctly if:**

1. Server connects to Pupil on first event
2. All interactions generate events
3. Events include proper context data
4. Timestamps are synchronized
5. No errors in any console
6. Pupil Capture receives annotations

## Next Steps After Testing

Once basic testing is complete:

1. **Run a full mock session** (5-7 minutes)
2. **Export data** from Pupil Player
3. **Verify CSV** contains all annotations
4. **Check timestamps** align properly
5. **Plan AOI definitions** for analysis

---

## Quick Test Commands

```bash
# Terminal 1: Start Pupil Capture
# (Open the application)

# Terminal 2: Start server
cd /Users/peoplegeek/Documents/ICSS/MSc/codes
npm run dev

# Terminal 3: Monitor events
cd /Users/peoplegeek/Documents/ICSS/MSc/codes
tail -f ~/.cursor/projects/*/terminals/3.txt | grep "Connected\|event\|Error"

# Browser: Open http://localhost:3000
```

---

**Status Indicators:**

🟢 **Green** = Working correctly  
🟡 **Yellow** = Partial functionality  
🔴 **Red** = Not working  

Check each component:
- [ ] Pupil Capture: ____
- [ ] Server: ____
- [ ] Event transmission: ____
- [ ] Data quality: ____

**Ready to test!** 🚀

