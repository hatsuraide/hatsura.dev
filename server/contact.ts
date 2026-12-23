import { isValidEmail, MIN_MESSAGE_LENGTH, MIN_SUBJECT_LENGTH } from '../src/lib/contact.ts';

function fail(statusCode: number, statusMessage: string, message: string) {
  return Response.json({ error: true, statusCode, statusMessage, message }, { status: statusCode });
}

export async function handleContact(req: Request): Promise<Response> {
  if (req.method !== 'POST') return fail(405, 'Method Not Allowed', 'Use POST');

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return fail(400, 'Invalid body', 'Request body must be JSON');
  }
  const { email, subject, message } = (body ?? {}) as Record<string, unknown>;

  if (typeof email !== 'string' || !isValidEmail(email)) {
    return fail(400, 'Invalid email', 'Please provide a valid email address');
  }
  if (typeof subject !== 'string' || subject.length < MIN_SUBJECT_LENGTH) {
    return fail(400, 'Invalid subject', 'Subject must be at least 3 characters');
  }
  if (typeof message !== 'string' || message.length < MIN_MESSAGE_LENGTH) {
    return fail(400, 'Invalid message', 'Message must be at least 10 characters');
  }
  if (message.split(' ').length < 3) {
    return fail(400, 'Invalid message', 'Message must contain at least 2 spaces');
  }

  try {
    const webhookUrl = process.env.DISCORD_WEBHOOK;
    if (!webhookUrl) throw new Error('Discord webhook URL is not configured');

    const response = await fetch(webhookUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        embeds: [
          {
            title: `Contact Form: ${subject}`,
            description: message,
            color: 3447003, // Blue
            fields: [{ name: 'Email', value: email }],
            timestamp: new Date().toISOString(),
          },
        ],
      }),
    });

    if (!response.ok) {
      throw new Error(`Discord API error: ${response.status} - ${await response.text()}`);
    }
    return Response.json({ success: true });
  } catch (error) {
    console.error('Failed to send message to Discord:', error);
    return fail(500, 'Failed to send message', 'The message could not be delivered');
  }
}
