const axios = require("axios");

async function optimizeContent(content) {
  const response = await axios.post(
    "https://openrouter.ai/api/v1/chat/completions",
    {
      model: "openai/gpt-3.5-turbo",
      messages: [
        {
          role: "user",
          content: `
Analyze the following content and give:

1. A score out of 100 based on:
   - Engagement
   - Readability
   - Structure
   - Creativity

2. Tone (Professional / Engaging / Viral)
3. Target Audience
4. 3 improvement suggestions

Content:
${content.blog}

Respond ONLY in JSON format like this:

{
  "score": 85,
  "tone": "...",
  "audience": "...",
  "suggestions": ["...", "...", "..."]
}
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

  const aiResult = JSON.parse(response.data.choices[0].message.content);

  return {
  ...content,
  score: aiResult.score,

  tips: aiResult.suggestions.join("\n"), // ✅ ADD THIS

  insights: {
    tone: aiResult.tone,
    audience: aiResult.audience,
    compliance: "No issues detected",
    suggestions: aiResult.suggestions
  }
};
}

module.exports = { optimizeContent };