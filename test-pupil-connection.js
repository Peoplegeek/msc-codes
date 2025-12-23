#!/usr/bin/env node

// Simple test script to verify Pupil connection
const zmq = require('zeromq');

async function testPupilConnection() {
  console.log('🔍 Testing Pupil Labs connection...\n');
  
  const sock = new zmq.Request();
  
  try {
    console.log('📡 Connecting to Pupil Remote (tcp://127.0.0.1:50020)...');
    sock.connect('tcp://127.0.0.1:50020');
    
    console.log('⏰ Requesting time sync...');
    await sock.send('T');
    
    const [msg] = await sock.receive();
    const pupilTime = parseFloat(msg.toString());
    const systemTime = Date.now() / 1000;
    const offset = pupilTime - systemTime;
    
    console.log('✅ SUCCESS! Connection established\n');
    console.log('📊 Results:');
    console.log(`   Pupil Time:   ${pupilTime.toFixed(6)} seconds`);
    console.log(`   System Time:  ${systemTime.toFixed(6)} seconds`);
    console.log(`   Offset:       ${offset.toFixed(6)} seconds`);
    console.log(`   Offset (ms):  ${(offset * 1000).toFixed(2)} ms\n`);
    
    console.log('🎉 Pupil Labs integration is working correctly!');
    console.log('✨ You can now run the experiment with eye tracking enabled.\n');
    
    process.exit(0);
  } catch (error) {
    console.error('❌ ERROR: Connection failed\n');
    console.error('📋 Details:', error.message);
    console.error('\n🔧 Troubleshooting:');
    console.error('   1. Make sure Pupil Capture is running');
    console.error('   2. Verify "Pupil Remote" plugin is enabled');
    console.error('   3. Check that port 50020 is accessible');
    console.error('   4. Look for "Bound to tcp://127.0.0.1:50020" in Pupil Capture\n');
    
    process.exit(1);
  }
}

testPupilConnection();

