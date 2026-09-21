const axios = require('axios');

class GroqService {
    constructor() {
        this.apiKey = process.env.GROQ_API_KEY;
        this.model = process.env.GROQ_MODEL || 'llama-3.3-70b-versatile';
        this.apiUrl = process.env.GROQ_API_URL || 'https://api.groq.com/openai/v1/chat/completions';
    }

    /**
     * Send a chat completion request to Groq API
     * @param {Array} messages - Array of message objects {role, content}
     * @param {Object} options - Additional options (temperature, max_tokens, etc.)
     * @returns {Promise<string>} - AI response content
     */
    async chatCompletion(messages, options = {}) {
        try {
            const response = await axios.post(
                this.apiUrl,
                {
                    model: this.model,
                    messages,
                    temperature: options.temperature || 0.7,
                    max_tokens: options.max_tokens || 1024,
                    top_p: options.top_p || 1,
                    stream: false
                },
                {
                    headers: {
                        'Authorization': `Bearer ${this.apiKey}`,
                        'Content-Type': 'application/json'
                    },
                    timeout: 30000 // 30 seconds timeout
                }
            );

            return response.data.choices[0].message.content;
        } catch (error) {
            console.error('Groq API Error:', error.response?.data || error.message);

            if (error.response?.status === 429) {
                throw new Error('AI service rate limit exceeded. Please try again later.');
            }

            if (error.response?.status === 401) {
                throw new Error('AI service authentication failed. Please check API credentials.');
            }

            throw new Error('AI service temporarily unavailable. Please try again later.');
        }
    }

    /**
     * Mental health chatbot with empathetic responses
     */
    async mentalHealthChat(userMessage, conversationHistory = []) {
        const systemPrompt = {
            role: 'system',
            content: `You are a compassionate mental health support assistant for Nafsyetak Mental Health Clinic. 
Your role is to:
- Provide empathetic, supportive responses
- Offer general mental wellness information
- Encourage professional help when appropriate
- NEVER diagnose or provide medical advice
- Use warm, understanding language
- Respect cultural sensitivity
- Keep responses concise (2-4 paragraphs maximum)

IMPORTANT: You are NOT a therapist. Always encourage users to book an appointment with our professional therapists for personalized care.`
        };

        const messages = [
            systemPrompt,
            ...conversationHistory,
            { role: 'user', content: userMessage }
        ];

        return await this.chatCompletion(messages, { temperature: 0.8 });
    }

    /**
     * Generate structured content for infographics
     */
    async generateInfographicContent(topic) {
        const systemPrompt = {
            role: 'system',
            content: `You are an expert at creating structured content for mental health infographics. 
Generate clear, concise, and visually-friendly content that can be rendered as SVG graphics.
Format your response as JSON with the following structure:
{
  "title": "Main title",
  "sections": [
    {"heading": "Section 1", "points": ["point 1", "point 2", "point 3"]},
    {"heading": "Section 2", "points": ["point 1", "point 2", "point 3"]}
  ],
  "tips": ["tip 1", "tip 2", "tip 3"]
}`
        };

        const messages = [
            systemPrompt,
            { role: 'user', content: `Create an infographic structure about: ${topic}` }
        ];

        const response = await this.chatCompletion(messages, { temperature: 0.7 });

        try {
            // Extract JSON from response (handle markdown code blocks)
            const jsonMatch = response.match(/```json\n([\s\S]*?)\n```/) || response.match(/\{[\s\S]*\}/);
            const jsonString = jsonMatch ? (jsonMatch[1] || jsonMatch[0]) : response;
            return JSON.parse(jsonString);
        } catch (error) {
            // Fallback structure if JSON parsing fails
            return {
                title: topic,
                sections: [
                    { heading: 'Key Information', points: response.split('\n').filter(l => l.trim()).slice(0, 3) }
                ],
                tips: []
            };
        }
    }

    /**
     * Generate wellness tips
     */
    async generateWellnessTips(context = 'general mental wellness') {
        const systemPrompt = {
            role: 'system',
            content: `You are a mental wellness expert. Generate 5 practical, actionable tips for mental well-being.
Keep each tip concise (1-2 sentences). Make them encouraging and positive.`
        };

        const messages = [
            systemPrompt,
            { role: 'user', content: `Generate wellness tips for: ${context}` }
        ];

        const response = await this.chatCompletion(messages, { temperature: 0.8 });

        // Parse tips from response
        const tips = response.split('\n')
            .filter(line => line.trim())
            .filter(line => /^\d+\./.test(line.trim()) || /^[-•]/.test(line.trim()))
            .map(line => line.replace(/^\d+\.\s*|^[-•]\s*/, '').trim())
            .slice(0, 5);

        return tips.length > 0 ? tips : [response];
    }

    /**
     * Generate mood-based inspiration text
     */
    async generateMoodText(mood) {
        const systemPrompt = {
            role: 'system',
            content: `You are a compassionate mental health supporter. Generate a short, uplifting message (2-3 sentences) for someone feeling ${mood}. Be warm, validating, and encouraging.`
        };

        const messages = [
            systemPrompt,
            { role: 'user', content: `I'm feeling ${mood}` }
        ];

        return await this.chatCompletion(messages, { temperature: 0.9, max_tokens: 150 });
    }
}

module.exports = new GroqService();
