import axios from 'axios';

export class ContentOptimizer {
  async optimize(text, locale = 'en') {
    if (!text || text.trim().length === 0) {
      return 'Please provide text to optimize.';
    }

    const localeHint = locale === 'si' 
      ? 'Sri Lankan audience with cultural relevance' 
      : 'global English-speaking audience with strong SEO focus';

    const prompt = `You are an expert SEO content writer, content strategist, conten creator and copywriter .

Your task: Rewrite the following text to be highly engaging, SEO-optimized, concise, persuasive, and professional.

Guidelines:
- Stay 100% on-topic — only use related themes, products, or ideas from the original text.
- Do NOT mention any unrelated words orproducts name unless explicitly in the input.
- Naturally include relevant keywords based on the original content.
- Use persuasive language with clear benefits and strong calls-to-action.
- Improve readability: short sentences, active voice, scannable structure.
- Adapt tone slightly for a ${localeHint}.
- Output ONLY the optimized text — no explanations, no labels, no quotes.

Original text:
"${text.trim()}"

Optimized version:`;

    try {
      const response = await axios.post(
        'https://api.groq.com/openai/v1/chat/completions',
        {
          model: 'llama-3.3-70b-versatile', // Best current Groq model (fast + high quality)
          messages: [{ role: 'user', content: prompt }],
          temperature: 0.7,
          max_tokens: 500,
          top_p: 0.9,
        },
        {
          headers: {
            'Authorization': `Bearer ${process.env.GROQ_API_KEY}`,
            'Content-Type': 'application/json',
          },
          timeout: 20000, // 20 seconds timeout
        }
      );

      const optimized = response.data?.choices?.[0]?.message?.content?.trim();

      if (optimized && optimized.length > 10) {
        // Clean any leftover label if model includes it
        return optimized
          .split(/optimized version:/i)[1]?.trim() || optimized;
      }

      return `Optimized: ${text.trim()} — Enhance with clear benefits, keywords, and a strong call-to-action!`;

    } catch (error) {
      console.error('Groq API Error:');
      if (error.response) {
        console.error('Status:', error.response.status);
        console.error('Response:', error.response.data);
      } else if (error.code === 'ECONNABORTED') {
        console.error('Request timed out');
      } else {
        console.error('Message:', error.message);
      }

      return `Optimized (fallback): ${text.trim()} — Make it more engaging with natural keywords, benefits, and a compelling call-to-action!`;
    }
  }

  schedule(optimizedText, delayMinutes = 5) {
    if (!optimizedText) return null;

    const scheduledTime = new Date(Date.now() + delayMinutes * 60000);
    console.log(`🕒 ScriptZen Scheduled Post:
"${optimizedText.substring(0, 100)}..."
→ Scheduled for: ${scheduledTime.toLocaleString()}`);

    return scheduledTime;
  }
}