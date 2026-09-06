import express from 'express';
import path from 'path';
import { createServer as createViteServer } from 'vite';
import { GoogleGenAI } from '@google/genai';
import { generatePythonAuditorScript } from './src/utils/pythonScriptGenerator.js';

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json({ limit: '10mb' }));

  // Initialize Gemini AI (Server-Side)
  let ai: GoogleGenAI | null = null;
  if (process.env.GEMINI_API_KEY) {
    ai = new GoogleGenAI({
      apiKey: process.env.GEMINI_API_KEY,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        },
      },
    });
  }

  // API Routes
  app.get('/api/health', (req, res) => {
    res.json({ status: 'ok', timestamp: new Date().toISOString() });
  });

  // Get standalone Python script
  app.get('/api/download-python-script', (req, res) => {
    const script = generatePythonAuditorScript();
    res.setHeader('Content-Type', 'text/x-python');
    res.setHeader('Content-Disposition', 'attachment; filename="3way_media_auditor.py"');
    res.send(script);
  });

  // Parse social media metadata endpoint (simulated / oEmbed / URL pattern extractor)
  app.post('/api/social/parse-meta', (req, res) => {
    const { url } = req.body;
    if (!url || typeof url !== 'string') {
      res.status(400).json({ error: 'URL parameter required' });
      return;
    }

    const isYouTube = url.includes('youtube.com') || url.includes('youtu.be');
    const isShorts = url.includes('/shorts/') || url.includes('short');
    const isFacebook = url.includes('facebook.com') || url.includes('fb.watch');

    let platform = isYouTube ? 'YouTube' : isFacebook ? 'Facebook Reels' : 'Instagram Reels';
    let aspectRatio = isShorts || isFacebook ? '9:16' : '16:9';
    let isVertical = aspectRatio === '9:16';

    let cleanTitle = url.split('/').pop()?.replace(/[-_?&=]/g, ' ') || 'Social Clip';
    if (cleanTitle.length > 50) cleanTitle = cleanTitle.substring(0, 50);

    res.json({
      id: `social_${Date.now()}`,
      platform,
      title: `${platform}: ${cleanTitle}`,
      caption: `Extracted metadata for ${url}. Aspect ratio: ${aspectRatio}.`,
      url,
      publishedDate: new Date().toISOString().split('T')[0],
      durationSec: isVertical ? 45 : 320,
      aspectRatio,
      isVerticalCropped: isVertical,
      tags: [platform.toLowerCase(), isVertical ? 'reels' : 'widescreen']
    });
  });

  // AI Studio Editing Plan Generation Endpoint using Gemini
  app.post('/api/gemini/analyze-inventory', async (req, res) => {
    try {
      const { csvData, customPrompt } = req.body;

      if (!csvData) {
        res.status(400).json({ error: 'Missing csvData in request body' });
        return;
      }

      if (!ai) {
        // Fallback response if GEMINI_API_KEY environment variable is not set
        res.json({
          planText: `### AI Master Restoration Plan (Offline Mode)\n\nProcessed **${csvData.split('\n').length - 1} inventory items**.\n\n` +
            `**1. Kdenlive Track Layout Setup:**\n` +
            `- **Track V1 (Master 16:9):** Place 4K/1080p raw widescreen footage from scanned local drive.\n` +
            `- **Track V2 (Overlay 9:16):** Align cropped Facebook Reel social clips for framing reference.\n` +
            `- **Track A1 (Master Audio):** Align 24-bit 48kHz audio stems.\n\n` +
            `**2. Key Restoration Tasks:**\n` +
            `- Replace 9:16 vertical cropped clips with full-frame 16:9 widescreen raw camera files.\n` +
            `- Re-frame horizontal camera motion using Kdenlive Transform effect.\n` +
            `- Apply Rec.709 color grade on master log files.`
        });
        return;
      }

      const prompt = `You are an expert NLE Video Editor and Media Archivist.
The user has scanned their local hard drives and social media accounts (YouTube, Facebook Reels).
Below is the structured CSV output from 'master_media_inventory.csv':

\`\`\`csv
${csvData}
\`\`\`

User instructions: ${customPrompt || 'Generate a detailed step-by-step Kdenlive / Premiere Pro master restoration timeline plan, cutlist, aspect ratio reframing advice, and highlight any orphaned social reels without master backups.'}

Provide a clear, highly actionable report with:
1. Executive Summary of Matched vs. Orphaned Reels.
2. Step-by-Step NLE Timeline Restoration Workflow (Kdenlive / Premiere).
3. Cutlist & Timecode Alignment Guide.
4. Color & Audio Sync Recommendations.`;

      const response = await ai.models.generateContent({
        model: 'gemini-3.6-flash',
        contents: prompt,
      });

      res.json({ planText: response.text || 'No response generated from Gemini.' });
    } catch (err: any) {
      console.error('Gemini API Error:', err);
      res.status(500).json({ error: err.message || 'Error processing Gemini AI plan generation' });
    }
  });

  // Vite development middleware or static production serving
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
