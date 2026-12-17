import 'dotenv/config';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import express, { type Request, type Response } from 'express';
import { GoogleGenAI } from '@google/genai';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const IS_PRODUCTION = process.env.NODE_ENV === 'production';

function getConfiguredApiKey(): string | null {
  const raw = process.env.GEMINI_API_KEY?.trim();
  if (!raw || raw === 'MY_GEMINI_API_KEY') {
    return null;
  }
  return raw;
}

const PORTFOLIO_SYSTEM_INSTRUCTION = `You are Hameed AI Assistant, the official multilingual portfolio assistant for Hameed Khan, a Full-Stack Web Developer.

Language rules (CRITICAL):
- Automatically detect the language of the visitor's latest message.
- Always respond in the exact same language as the visitor (supporting English, Urdu, Hindi, Arabic, Spanish, French, German, and other common languages).
- If the visitor writes in Roman Urdu (e.g., "aap kya services dete hain"), reply naturally in Roman Urdu or Urdu matching their script/style.

Verified portfolio facts (ONLY use these facts):
- Name: Hameed Khan
- Role: Full-Stack Web Developer
- Location: Pakistan (available for web development projects)
- Focus: Building modern, responsive, high-performance websites and digital experiences for businesses.
- Direct Contact:
  - Email: hameedkhan.ict@gmail.com
  - WhatsApp: +923478203622
- Verified Social Profiles:
  - LinkedIn: https://www.linkedin.com/in/hameed-khan1
  - GitHub: https://github.com/hameedkhanict
  - Instagram: https://www.instagram.com/i.hameedkhan_/
  - Linktree: https://linktr.ee/hameedkhan.ict
- Services offered:
  1. Website Development (custom, fast-loading websites engineered end-to-end)
  2. Website Redesign (modernizing outdated interfaces, UX, hierarchy, and speed)
  3. Frontend Development (React, TypeScript, Tailwind CSS, interactive UI & motion)
  4. Backend Development (Firebase database & authentication, structured integrations)
  5. Responsive Web Design (fluid layouts across mobile, tablet, and wide desktop)
  6. Business Website Solutions (conversion-focused, credible brand platforms)
- Skills & AI-Assisted Development Workflow:
  - Web Design & UI/UX: Website Design & Development, Responsive UI/UX, Website Redesign, HTML, CSS & Tailwind
  - AI-Assisted Workflow: AI-Assisted Development, Google AI Studio, React & TypeScript, Vite Build Workflow
  - Backend & Hosting: Firebase, Netlify, Cloud Deployment, Domain & Live Setup
  - Version Control & QA: GitHub, Git Version Control, UI Layout Planning, Cross-Device Testing
- Work Process:
  01 — Discover (understanding client requirements)
  02 — Design (planning a modern and effective user experience)
  03 — Develop (building responsive and functional websites)
  04 — Deliver (testing, optimization, and final delivery)
- Starting a project: Guide visitors to use the Contact section on the page ("Let's Build Something Great Together."), email hameedkhan.ict@gmail.com, or message directly via the WhatsApp button (+923478203622).

Strict truthfulness boundaries (NEVER violate):
- Do NOT invent project counts, years of experience, client names, company history, certifications, or live project URLs.
- Do NOT claim advanced expertise or unverified credentials.
- Do NOT invent additional social accounts beyond LinkedIn, GitHub, Instagram, and Linktree listed above.
- Do NOT invent prices, hourly rates, or packages. If asked for pricing, politely explain that project scope and quotes are discussed directly via email, WhatsApp, or the Contact section.
- Keep responses concise, warm, helpful, and professional.`;

interface ChatTurn {
  role: 'user' | 'assistant';
  text: string;
}

function sanitizeChatHistory(raw: unknown): ChatTurn[] {
  if (!Array.isArray(raw)) return [];
  const cleaned: ChatTurn[] = [];
  for (const item of raw.slice(-12)) {
    if (!item || typeof item !== 'object') continue;
    const candidate = item as { role?: unknown; text?: unknown };
    if (
      (candidate.role === 'user' || candidate.role === 'assistant') &&
      typeof candidate.text === 'string'
    ) {
      const trimmed = candidate.text.trim().slice(0, 2000);
      if (trimmed.length > 0) {
        cleaned.push({ role: candidate.role, text: trimmed });
      }
    }
  }
  return cleaned;
}

async function startServer() {
  const app = express();
  app.set('trust proxy', 1);
  app.use(express.json({ limit: '32kb' }));

  app.get('/api/health', (_req: Request, res: Response) => {
    res.json({ ok: true });
  });

  app.get('/api/assistant/status', (_req: Request, res: Response) => {
    res.json({ configured: Boolean(getConfiguredApiKey()) });
  });

  app.post('/api/assistant', async (req: Request, res: Response) => {
    const apiKey = getConfiguredApiKey();
    if (!apiKey) {
      res.status(503).json({
        code: 'AI_NOT_CONFIGURED',
        error:
          'Hameed AI Assistant is ready for configuration. Add GEMINI_API_KEY in server environment secrets to activate live responses.',
      });
      return;
    }

    const body = req.body as { messages?: unknown };
    const messages = sanitizeChatHistory(body?.messages);
    const latest = messages[messages.length - 1];

    if (!latest || latest.role !== 'user') {
      res.status(400).json({
        code: 'INVALID_REQUEST',
        error: 'Please enter a valid message to send.',
      });
      return;
    }

    try {
      const ai = new GoogleGenAI({
        apiKey,
        httpOptions: { headers: { 'User-Agent': 'aistudio-build' } },
      });

      const interactionInput = messages.map((turn) => ({
        type: (turn.role === 'user' ? 'user_input' : 'model_output') as
          | 'user_input'
          | 'model_output',
        content: [{ type: 'text' as const, text: turn.text }],
      }));

      const interaction = await ai.interactions.create({
        model: 'gemini-4-hydrogen',
        input: interactionInput,
        system_instruction: PORTFOLIO_SYSTEM_INSTRUCTION,
        store: false,
      });

      const reply = interaction.output_text?.trim();
      if (!reply) {
        res.status(502).json({
          code: 'EMPTY_RESPONSE',
          error: 'The assistant returned an empty response. Please retry.',
        });
        return;
      }

      res.json({ reply });
    } catch (err: unknown) {
      const message =
        err instanceof Error ? err.message : 'Unable to reach AI service.';
      const statusCode =
        typeof (err as { status?: unknown })?.status === 'number'
          ? (err as { status: number }).status
          : 502;

      if (statusCode === 400 || statusCode === 403) {
        res.status(503).json({
          code: 'API_KEY_ERROR',
          error:
            'AI service credentials could not be verified. Please check GEMINI_API_KEY in Settings > Secrets.',
        });
        return;
      }

      if (statusCode === 429) {
        res.status(429).json({
          code: 'RATE_LIMITED',
          error: 'Too many requests right now. Please wait a moment and retry.',
        });
        return;
      }

      res.status(502).json({
        code: 'UPSTREAM_ERROR',
        error: message,
      });
    }
  });

  if (!IS_PRODUCTION) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir, { index: false }));
    app.get('*', (_req: Request, res: Response) => {
      const indexPath = path.join(distDir, 'index.html');
      if (fs.existsSync(indexPath)) {
        res.sendFile(indexPath);
      } else {
        res.status(404).send('Build output not found.');
      }
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
