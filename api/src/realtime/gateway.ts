import type { Server as HttpServer } from 'node:http';
import { Server } from 'socket.io';
import { logger } from '../lib/logger.js';

/**
 * Realtime Gateway (Socket.IO). Carries notifications, live captions and
 * proctoring events. Step 3 adds JWT authentication in a connection
 * middleware and joins each socket to its user/section rooms; Step 5 sends
 * the first real events (class reminders).
 */
export function createRealtimeGateway(server: HttpServer, appUrl: string): Server {
  const io = new Server(server, {
    path: '/socket.io',
    cors: { origin: appUrl, credentials: true },
    serveClient: false,
  });

  io.on('connection', (socket) => {
    logger.debug({ id: socket.id }, 'socket connected');
    socket.on('disconnect', (reason) =>
      logger.debug({ id: socket.id, reason }, 'socket disconnected'),
    );
  });

  return io;
}
