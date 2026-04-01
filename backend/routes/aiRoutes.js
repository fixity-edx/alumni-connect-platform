const express = require('express');
const router = express.Router();
const dotenv = require('dotenv');

dotenv.config();

router.post('/chat', async (req, res) => {
    const { prompt } = req.body;

    if (!prompt) {
        return res.status(400).json({ message: 'Prompt is required' });
    }

    try {
        console.log("Attempting to connect to Groq API...");
        const response = await fetch('https://api.groq.com/openai/v1/chat/completions', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${process.env.GROK_API_KEY}`
            },
            body: JSON.stringify({
                messages: [
                    { role: 'system', content: 'You are a helpful assistant for the Alumni Connect Platform.' },
                    { role: 'user', content: prompt }
                ],
                model: 'llama-3.3-70b-versatile',
                stream: false
            })
        });

        if (!response.ok) {
            const errorText = await response.text();
            console.error('Groq (NOT Grok) API Error:', response.status, errorText);
            throw new Error(`Groq API Error: ${response.statusText}`);
        }

        const data = await response.json();
        const aiMessage = data.choices[0].message.content;

        res.json({ message: aiMessage });
    } catch (error) {
        console.error('Groq Connection Error:', error);
        res.status(500).json({ message: 'Error processing AI request' });
    }
});

module.exports = router;
