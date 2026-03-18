const axios = require("axios");

async function generateContent(topic) {
  const response = await axios.post(
    "https://openrouter.ai/api/v1/chat/completions",
    {
      model: "openai/gpt-3.5-turbo",
      messages: [
        {
          role: "user",
          content: `
You are an expert content creator.

Write HIGHLY engaging content about: ${topic}

Follow this structure:

1. Start with a powerful hook (attention-grabbing first line)
2. Use short paragraphs
3. Keep tone modern and engaging
4. Add storytelling or relatable points
5. End with a strong conclusion or call-to-action

Also:
- Avoid boring explanations
- Make it LinkedIn-ready
- Make it feel human, not robotic
          `
        }
      ]
    },
    {
      headers: {
        Authorization: `Bearer ${process.env.OPENAI_API_KEY}`,
        "Content-Type": "application/json"
      }
    }
  );

  return response.data.choices[0].message.content;
}

module.exports = { generateContent };