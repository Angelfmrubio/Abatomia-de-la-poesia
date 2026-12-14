import { GoogleGenAI } from '@google/genai';

const sleep = (ms: number) => new Promise(r => setTimeout(r, ms));

export default async function handler(req: any, res: any) {
  if (req.method !== 'POST') {
    res.status(405).json({ error: 'Method not allowed' });
    return;
  }
  try {
    const apiKey = process.env.GEMINI_API_KEY || process.env.API_KEY;
    if (!apiKey) {
      res.status(500).json({ error: 'GEMINI_API_KEY no configurada en el servidor' });
      return;
    }
    const ALLOWED_MODELS = ['gemini-3.5-flash-lite', 'gemini-3.5-flash', 'gemini-3.8-flash'];
    const requestedModel = req.body && req.body.model;
    const model = ALLOWED_MODELS.includes(requestedModel) ? requestedModel : 'gemini-3.5-flash-lite';
    const prompt = req.body && req.body.prompt;
    if (typeof prompt !== 'string' || !prompt.trim()) {
      res.status(400).json({ error: 'Falta el prompt' });
      return;
    }
    const ai = new GoogleGenAI({ apiKey });
    let lastError: any = null;
    for (let attempt = 0; attempt < 2; attempt++) {
      try {
        const response = await ai.models.generateContent({
          model,
          contents: prompt,
        });
        const text = (response.text || '').trim();
        if (!text) throw new Error('La respuesta de la API no contenia texto.');
        res.status(200).json({ text });
        return;
      } catch (e: any) {
        lastError = e;
        const msg = e instanceof Error ? e.message : String(e);
        const transient = /503|UNAVAILABLE|high demand|overloaded|429|RESOURCE_EXHAUSTED/i.test(msg);
        if (!transient || attempt === 1) break;
        await sleep(1500);
      }
    }
    const message = lastError instanceof Error ? lastError.message : String(lastError);
    res.status(502).json({ error: 'El servicio de poesia esta ocupado o no disponible en este momento. Intenta de nuevo en unos segundos.', detail: message });
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error);
    res.status(500).json({ error: message });
  }
}
