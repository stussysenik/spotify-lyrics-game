import { json } from '@sveltejs/kit';

export async function POST({ request }) {
  const formData = await request.formData();
  const socketId = formData.get('socket_id') as string;
  const channelName = formData.get('channel_name') as string;

  if (!socketId || !channelName) {
    return json({ error: 'Missing socket_id or channel_name' }, { status: 400 });
  }

  // Mock auth for development — returns a fake auth signature
  // Replace with real Pusher SDK when keys are configured
  return json({
    auth: `mock-auth:${socketId}:${channelName}`,
    channel_data: JSON.stringify({
      user_id: crypto.randomUUID(),
      user_info: {},
    }),
  });
}
