import OpenAI from 'openai';

// Initialize OpenAI client
// If API key is missing, we will fallback to mock data in the service layer
export const openai = new OpenAI({
    apiKey: process.env.OPENAI_API_KEY || 'dummy-key',
    baseURL: 'https://openrouter.ai/api/v1',
    dangerouslyAllowBrowser: false,
    defaultHeaders: {
        "HTTP-Referer": "https://learnpath.ai", // Optional, for including your app on openrouter.ai rankings.
        "X-Title": "LearnPath AI", // Optional. Shows in rankings on openrouter.ai.
    },
});

export async function generateLearningPath(topic: string, goal: string) {
    // Mock response if no key
    if (!process.env.OPENAI_API_KEY || process.env.OPENAI_API_KEY === 'placeholder') {
        return getMockPath(topic);
    }

    try {
        const response = await openai.chat.completions.create({
            model: "google/gemini-2.0-flash-001", // Using a solid model on OpenRouter, or openai/gpt-4o
            messages: [
                {
                    role: "system",
                    content: `You are an expert curriculum designer. Create a structured learning path for the user's topic.
          Return ONLY valid JSON.
          Format:
          {
            "topic": "string",
            "difficulty": "Beginner" | "Intermediate" | "Advanced",
            "estimated_duration": "string",
            "lessons": [
              {
                "title": "string",
                "description": "string",
                "estimated_time": "string",
                "outcome": "string",
                "external_resources": [{"title": "string", "url": "string"}]
              }
            ]
          }
          Create 5-7 lessons.`
                },
                {
                    role: "user",
                    content: `Create a learning path for: ${topic}. User goal: ${goal}`
                }
            ],
            response_format: { type: "json_object" }
        });

        return JSON.parse(response.choices[0].message.content || "{}");
    } catch (error) {
        console.error("AI Generation Error:", error);
        return getMockPath(topic);
    }
}

function getMockPath(topic: string) {
    return {
        topic: topic,
        difficulty: "Beginner",
        estimated_duration: "2 Weeks",
        lessons: [
            {
                title: `Introduction to ${topic}`,
                description: "Understanding the basics and core concepts.",
                estimated_time: "30 mins",
                outcome: "Understand core terminology",
                external_resources: []
            },
            {
                title: "Setting up the Environment",
                description: "Getting tools and software ready.",
                estimated_time: "45 mins",
                outcome: "Working environment ready",
                external_resources: []
            },
            {
                title: "Core Concepts Deep Dive",
                description: "Exploring the fundamental principles in depth.",
                estimated_time: "60 mins",
                outcome: "Solid grasp of fundamentals",
                external_resources: []
            },
            {
                title: "Practical Application",
                description: "Applying what you learned in a small project.",
                estimated_time: "90 mins",
                outcome: "First mini-project completed",
                external_resources: []
            },
            {
                title: "Advanced Topics Overview",
                description: "Brief look at where to go next.",
                estimated_time: "40 mins",
                outcome: "Roadmap for future learning",
                external_resources: []
            }
        ]
    };
}
