import { writable, type Writable } from 'svelte/store';
import type { Player, GameConfig } from './types';

interface GameEvent {
  type: string;
  payload: unknown;
  senderId?: string;
  timestamp: number;
}

type EventHandler = (event: GameEvent) => void;

function generateId(): string {
  return Math.random().toString(36).substring(2, 10);
}

export class GameChannel {
  private handlers = new Map<string, Set<EventHandler>>();
  private playerId: string;
  private channel: string;
  connected: Writable<boolean> = writable(false);

  constructor(channel: string) {
    this.channel = channel;
    this.playerId = generateId();
    this.connected.set(true);
  }

  get id(): string {
    return this.playerId;
  }

  on(event: string, handler: EventHandler): () => void {
    if (!this.handlers.has(event)) {
      this.handlers.set(event, new Set());
    }
    this.handlers.get(event)!.add(handler);
    return () => {
      this.handlers.get(event)?.delete(handler);
    };
  }

  send(event: string, payload: unknown): void {
    const gameEvent: GameEvent = {
      type: event,
      payload,
      senderId: this.playerId,
      timestamp: Date.now(),
    };
    // In production, this broadcasts via Pusher
    // For prototype, we simulate local delivery
    const handlers = this.handlers.get(event);
    if (handlers) {
      setTimeout(() => {
        handlers.forEach(h => h(gameEvent));
      }, 0);
    }
  }

  broadcast(event: string, payload: unknown): void {
    this.send(event, payload);
  }

  disconnect(): void {
    this.handlers.clear();
    this.connected.set(false);
  }
}

let instance: GameChannel | null = null;

export function getChannel(roomCode: string): GameChannel {
  if (!instance) {
    instance = new GameChannel(roomCode);
  }
  return instance;
}

export function disconnectChannel(): void {
  instance?.disconnect();
  instance = null;
}
