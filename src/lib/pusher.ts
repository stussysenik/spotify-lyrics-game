import Pusher from 'pusher-js';

export function createPusherClient(): Pusher {
  const pusher = new Pusher(import.meta.env.VITE_PUSHER_KEY ?? 'mock-key', {
    cluster: import.meta.env.VITE_PUSHER_CLUSTER ?? 'us3',
    authEndpoint: '/api/pusher/auth',
  });
  return pusher;
}
