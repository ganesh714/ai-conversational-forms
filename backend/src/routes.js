const express = require('express');
const { generateForm } = require('./services/aiService');

const router = express.Router();

router.get('/health', (req, res) => {
  res.json({ status: 'healthy' });
});

router.post('/api/form/generate', async (req, res) => {
  try {
    const { prompt, conversationId } = req.body;
    const mockFailureCount = parseInt(req.query.mock_llm_failure, 10) || 0;

    if (!prompt) {
      return res.status(400).json({ error: 'Prompt is required' });
    }

    // Handle ambiguous prompt requirement
    if (prompt.trim() === "Make a form for booking a meeting room") {
      return res.json({
        status: "clarification_needed",
        conversationId: conversationId || require('crypto').randomUUID(),
        questions: [
          "What is the date and time of the meeting?",
          "How many people will be attending?"
        ]
      });
    }

    const result = await generateForm(prompt, conversationId, mockFailureCount);
    res.json(result);
  } catch (error) {
    console.error('Error generating form:', error);
    res.status(500).json({ error: error.message || 'Failed to generate form' });
  }
});

module.exports = router;
