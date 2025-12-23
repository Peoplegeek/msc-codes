import { Request } from 'zeromq';
import { encode } from '@msgpack/msgpack';

let socket: Request | null = null;
let timeOffset: number = 0;
let isConnected = false;

// Pupil Remote default
const PUPIL_REMOTE_URI = "tcp://127.0.0.1:50020";

export const pupilClient = {
  async connect() {
    if (isConnected && socket) return;

    try {
      socket = new Request();
      socket.connect(PUPIL_REMOTE_URI);
      
      // Sync time
      await socket.send("T");
      const [result] = await socket.receive();
      const pupilTime = parseFloat(result.toString());
      const now = Date.now() / 1000; // seconds
      
      timeOffset = pupilTime - now;
      isConnected = true;
      
      console.log('Connected to Pupil Remote');
      console.log('Pupil Time:', pupilTime);
      console.log('System Time:', now);
      console.log('Time Offset (s):', timeOffset);
    } catch (error) {
      console.error('Failed to connect to Pupil:', error);
      isConnected = false;
      socket = null;
    }
  },

  async sendAnnotation(label: string, customData: Record<string, unknown> = {}) {
    if (!isConnected || !socket) {
      await this.connect();
      if (!isConnected || !socket) return null;
    }

    try {
      // Calculate timestamp based on current time + offset
      const now = Date.now() / 1000;
      const timestamp = now + timeOffset;

      const annotation = {
        topic: 'annotation',
        label: label,
        timestamp: timestamp,
        duration: 0.0,
        custom: customData
      };

      // Send as MessagePack
      // Pupil Remote expects the raw msgpack bytes for a notification dict
      const packed = encode(annotation);
      await socket.send(packed);
      
      // Wait for reply
      const [reply] = await socket.receive();
      return reply.toString();
    } catch (error) {
      console.error('Error sending annotation:', error);
      // Reset connection on error
      isConnected = false;
      return null;
    }
  }
};

