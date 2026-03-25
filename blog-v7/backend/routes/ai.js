const router = require('express').Router();
const { protect } = require('../middleware/auth');

// ── Groq API helper ──────────────────────────────────────────
const callGroq = async (prompt) => {
  const apiKey = process.env.GROQ_API_KEY;

  if (!apiKey || apiKey === 'your_groq_api_key_here') {
    throw new Error('GROQ_API_KEY is not set in your .env file. Get a free key at console.groq.com');
  }

  const response = await fetch('https://api.groq.com/openai/v1/chat/completions', {
    method: 'POST',
    headers: {
      'Authorization': 'Bearer ' + apiKey,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      model: 'llama-3.1-8b-instant',
      messages: [{ role: 'user', content: prompt }],
      max_tokens: 800,
      temperature: 0.7,
    }),
  });

  if (!response.ok) {
    const err = await response.json().catch(() => ({}));
    throw new Error(err.error?.message || 'Groq API request failed. Status: ' + response.status);
  }

  const data = await response.json();
  return data.choices[0].message.content.trim();
};

// ── Generate 5 blog title suggestions ───────────────────────
router.post('/generate-titles', protect, async (req, res) => {
  try {
    const { topic, category } = req.body;
    if (!topic) return res.status(400).json({ message: 'Topic is required' });

    const prompt = `Generate exactly 5 creative and engaging blog post titles for the topic: "${topic}" in the category: "${category || 'General'}".

Rules:
- Make each title unique, catchy, and SEO-friendly
- Mix different styles: how-to, listicle, question, statement
- Return ONLY a valid JSON array of 5 strings
- No explanation, no markdown, just the JSON array

Example format: ["Title One", "Title Two", "Title Three", "Title Four", "Title Five"]`;

    const raw = await callGroq(prompt);

    // Extract JSON array from response
    const match = raw.match(/\[[\s\S]*\]/);
    if (!match) throw new Error('Could not parse titles from AI response');
    const titles = JSON.parse(match[0]);

    res.json({ titles });
  } catch (err) {
    console.error('AI generate-titles error:', err.message);
    res.status(500).json({ message: err.message || 'AI generation failed' });
  }
});

// ── Auto-generate post excerpt ───────────────────────────────
router.post('/summarize', protect, async (req, res) => {
  try {
    const { content, title } = req.body;
    if (!content) return res.status(400).json({ message: 'Content is required' });

    const prompt = `Write a compelling 1-2 sentence excerpt (max 180 characters) for a blog post titled "${title || 'Blog Post'}".

The excerpt should hook the reader and make them want to read more.
Return ONLY the excerpt text, nothing else.

Post content:
${content.substring(0, 1500)}`;

    const summary = await callGroq(prompt);
    res.json({ summary: summary.replace(/^"|"$/g, '').trim() });
  } catch (err) {
    console.error('AI summarize error:', err.message);
    res.status(500).json({ message: err.message || 'Summarization failed' });
  }
});

// ── Translate post content ───────────────────────────────────
router.post('/translate', protect, async (req, res) => {
  try {
    const { content, targetLanguage } = req.body;
    if (!content || !targetLanguage) {
      return res.status(400).json({ message: 'Content and target language are required' });
    }

    const prompt = `Translate the following blog post content to ${targetLanguage}.

Important rules:
- Keep all Markdown formatting (##, **, *, etc.) intact
- Preserve paragraph structure
- Only translate the text, not the markdown symbols
- Return ONLY the translated content, no explanation

Content to translate:
${content.substring(0, 2500)}`;

    const translated = await callGroq(prompt);
    res.json({ translated: translated.trim() });
  } catch (err) {
    console.error('AI translate error:', err.message);
    res.status(500).json({ message: err.message || 'Translation failed' });
  }
});

module.exports = router;
