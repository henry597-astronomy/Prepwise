type Request = {
  method?: string;
  body?: unknown;
};

type Response = {
  status: (code: number) => Response;
  json: (body: unknown) => void;
  setHeader: (name: string, value: string) => void;
};

type ChatCompletion = { choices?: Array<{ message?: { content?: string } }> };

export default async function handler(req: Request, res: Response) {
  res.setHeader('Cache-Control', 'no-store');
  if (req.method !== 'POST') return res.status(405).json({ error: 'Only POST is supported.' });

  const body = typeof req.body === 'string' ? JSON.parse(req.body) : req.body as { question?: unknown } | undefined;
  const question = typeof body?.question === 'string' ? body.question.trim().slice(0, 4000) : '';
  if (!question) return res.status(400).json({ error: 'A question is required.' });

  const apiKey = process.env.AI_API_KEY;
  if (!apiKey) return res.status(503).json({ error: 'Online AI is not configured yet.' });

  const baseUrl = (process.env.AI_API_BASE_URL || 'https://api.openai.com/v1').replace(/\/$/, '');
  const model = process.env.AI_MODEL || 'gpt-4o-mini';

  try {
    const upstream = await fetch(`${baseUrl}/chat/completions`, {
      method: 'POST',
      headers: { Authorization: `Bearer ${apiKey}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        model,
        temperature: 0.35,
        max_tokens: 500,
        messages: [
          { role: 'system', content: 'You are Prepwise, a concise and encouraging Grade 12 study assistant. Give hints and explanations, not cheating or unsafe advice. Use clear language and short paragraphs.' },
          { role: 'user', content: question },
        ],
      }),
    });

    if (!upstream.ok) {
      const detail = await upstream.text();
      console.error('AI provider error', upstream.status, detail.slice(0, 500));
      return res.status(502).json({ error: 'The online AI provider could not answer right now.' });
    }

    const result = await upstream.json() as ChatCompletion;
    const answer = result.choices?.[0]?.message?.content?.trim();
    if (!answer) return res.status(502).json({ error: 'The online AI returned an empty answer.' });
    return res.status(200).json({ answer });
  } catch (error) {
    console.error('AI proxy error', error);
    return res.status(502).json({ error: 'The online AI request failed.' });
  }
}
