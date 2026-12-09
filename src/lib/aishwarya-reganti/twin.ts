import { AISHWARYA_PROMPT } from './prompt'

export type Turn = { role: 'user' | 'assistant'; content: string }

const MAX_TURNS = 10
const MAX_CHARS = 1500
const DEFAULT_MODEL = 'google/gemini-3.5-flash'

export class OpenRouterError extends Error {
  constructor(public status: number, body: string) {
    super(`OpenRouter ${status}: ${body}`)
  }
}

/* One reply from Aishwarya's twin, through OpenRouter with the same model as the voice agents. */
export async function askAishwarya(turns: Turn[], askerName?: string, extraSystem?: string): Promise<string> {
  const key = process.env.OPENROUTER_API_KEY
  if (!key) throw new Error('OPENROUTER_API_KEY is not set')

  const history = turns
    .filter((t) => t.content.trim())
    .slice(-MAX_TURNS)
    .map((t) => ({ role: t.role, content: t.content.slice(0, MAX_CHARS) }))
  const base = askerName ? `${AISHWARYA_PROMPT}\n# WHO IS ASKING\nTheir name is ${askerName}.\n` : AISHWARYA_PROMPT
  const system = extraSystem ? `${base}\n${extraSystem}\n` : base

  const call = (model: string) =>
    fetch('https://openrouter.ai/api/v1/chat/completions', {
      method: 'POST',
      headers: { Authorization: `Bearer ${key}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        model,
        reasoning: { effort: 'minimal' },
        temperature: 0.4,
        max_tokens: 1500,
        messages: [{ role: 'system', content: system }, ...history],
      }),
    })
  // google/gemini-2.5-flash was retired on OpenRouter (404). If OPENROUTER_MODEL still names a model that
  // fails, retry once with the default so the twin keeps answering.
  const configured = process.env.OPENROUTER_MODEL
  let res = await call(configured || DEFAULT_MODEL)
  if (!res.ok && configured && configured !== DEFAULT_MODEL) {
    console.error(`[aishwarya-reganti] OPENROUTER_MODEL ${configured} failed with ${res.status}, retrying with ${DEFAULT_MODEL}`)
    res = await call(DEFAULT_MODEL)
  }
  if (!res.ok) throw new OpenRouterError(res.status, (await res.text()).slice(0, 300))
  const data = await res.json()
  const reply = data.choices?.[0]?.message?.content?.trim()
  if (!reply) throw new Error('OpenRouter returned no reply')
  return reply
}
