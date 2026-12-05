import path from 'node:path';
import { fileURLToPath } from 'node:url';
import dotenv from 'dotenv';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
dotenv.config({ path: path.resolve(__dirname, '../.env') });

const { default: app } = await import('./app.js');
const { isGeminiConfigured } = await import('./controllers/analyzeController.js');

const PORT = process.env.PORT || 5000;

if (!process.env.VERCEL) {
  app.listen(PORT, () => {
    const mode = isGeminiConfigured() ? 'Live Gemini AI' : 'Demo Mode (no GEMINI_API_KEY)';
    console.log(`BriefReady API running on http://localhost:${PORT} [${mode}]`);
  });
}

export default app;
