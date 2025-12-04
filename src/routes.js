const router = require('express').Router();
const openai = require('./providers/openai');
const hf = require('./providers/huggingface');

router.get('/health', (req, res) => res.json({ status: 'ok' }));

router.post('/chat', async (req, res) => {
  try {
    const user = req.body?.message || 'Hello';
    const content = await openai.chat([
      { role: 'system', content: 'You are a helpful assistant.' },
      { role: 'user', content: user }
    ]);
    res.json({ reply: content });
  } catch (error) {
    console.error('[chat]', error);
    res.status(500).json({ error: 'OpenAI request failed' });
  }
});

router.post('/sentiment', async (req, res) => {
  try {
    const text = req.body?.text || '';
    const result = await hf.sentiment(text);
    res.json({ result });
  } catch (error) {
    console.error('[sentiment]', error);
    res.status(500).json({ error: 'HuggingFace request failed' });
  }
});

module.exports = router;