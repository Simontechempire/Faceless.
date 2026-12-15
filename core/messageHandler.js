// ============================================×
// Faceless XD - MESSAGE HANDLER
// DEVELOPED BY Faceless
// ============================================×

import {
  createMessageHandler as createSharedMessageHandler
} from '../lib/handler.js';

export function createMessageHandler(sock, isSubBotSession = false) {
  return createSharedMessageHandler(
    sock,
    isSubBotSession
  );
}
