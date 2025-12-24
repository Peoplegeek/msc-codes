import { Request, Context } from 'zeromq';
import { encode } from '@msgpack/msgpack';

const context = new Context();
context.blocky = false;

let socket: Request | null = null;
let timeOffset: number = 0;
let isConnected = false;
let connectionAttempted = false;

const PUPIL_REMOTE_URI = "tcp://127.0.0.1:50020";
const CONNECTION_TIMEOUT_MS = 2000;
const SEND_TIMEOUT_MS = 1000;

export const pupilClient = {
  async connect() {
    if (isConnected && socket) return true;
    if (connectionAttempted) return false;

    connectionAttempted = true;

    try {
      socket = new Request({ context });
      socket.connect(PUPIL_REMOTE_URI);
      socket.sendTimeout = SEND_TIMEOUT_MS;
      socket.receiveTimeout = CONNECTION_TIMEOUT_MS;
      socket.linger = 0;
      
      await socket.send("T");
      const [result] = await socket.receive();
      const pupilTime = parseFloat(result.toString());
      const now = Date.now() / 1000;
      
      timeOffset = pupilTime - now;
      isConnected = true;
      
      console.log('✓ Connected to Pupil Remote');
      console.log(`  Pupil Time: ${pupilTime.toFixed(3)}s`);
      console.log(`  System Time: ${now.toFixed(3)}s`);
      console.log(`  Time Offset: ${timeOffset.toFixed(3)}s`);
      return true;
    } catch {
      console.warn('⚠ Pupil is not available - continuing without eye tracking');
      isConnected = false;
      socket = null;
      return false;
    }
  },

  async sendAnnotation(label: string, customData: Record<string, unknown> = {}) {
    if (!isConnected) {
      if (!connectionAttempted) {
        await this.connect();
      }
      if (!isConnected) return null;
    }

    if (!socket) return null;

    try {
      const now = Date.now() / 1000;
      const timestamp = now + timeOffset;

      const annotation = {
        topic: 'annotation',
        label: label,
        timestamp: timestamp,
        duration: 0.0,
        custom: customData
      };

      const packed = encode(annotation);
      await socket.send(packed);
      
      const [reply] = await socket.receive();
      return reply.toString();
    } catch {
      console.warn(`Failed to send Pupil annotation [${label}]`);
      isConnected = false;
      return null;
    }
  },

  isAvailable() {
    return isConnected;
  },

  resetConnection() {
    isConnected = false;
    connectionAttempted = false;
    if (socket) {
      try {
        socket.close();
      } catch {
        // Ignore close errors
      }
      socket = null;
    }
  }
};

