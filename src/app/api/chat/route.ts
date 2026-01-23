import { createClient } from "@/lib/supabase/server";
import { openai } from "@/lib/ai";
import { NextResponse } from "next/server";

export async function POST(request: Request) {
    const supabase = await createClient();
    const { data: { user } } = await supabase.auth.getUser();

    if (!user) {
        return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { message } = await request.json();

    // Fetch user context: streaks, points, paths
    const { data: streaks } = await supabase.from("streaks").select("current_streak").eq("user_id", user.id).single();
    const { data: points } = await supabase.from("points").select("total_points").eq("user_id", user.id).single();

    const currentStreak = streaks?.current_streak || 0;
    const isAdvancedMode = currentStreak >= 7;

    // Mock response if no key
    if (!process.env.OPENAI_API_KEY || process.env.OPENAI_API_KEY === 'placeholder') {
        return NextResponse.json({
            reply: `[Mock AI]: I see you have a streak of ${currentStreak} days. ${isAdvancedMode ? 'You are in Advanced Mode!' : 'Keep going to unlock Advanced Mode.'} (Set OPENAI_API_KEY for real responses)`
        });
    }

    try {
        const systemPrompt = `You are a helpful learning assistant for LearnPath AI.
    User Stats:
    - Streak: ${currentStreak} days
    - Points: ${points?.total_points || 0}
    - Advanced Mode: ${isAdvancedMode ? "ACTIVE" : "INACTIVE"}
    
    ${isAdvancedMode ? "Provide deep, advanced insights and challenge the user." : "Provide encouraging, supportive guidance to help build consistency."}
    
    Keep responses concise and motivating.`;

        const response = await openai.chat.completions.create({
            model: "google/gemini-2.0-flash-001",
            messages: [
                { role: "system", content: systemPrompt },
                { role: "user", content: message }
            ]
        });

        return NextResponse.json({ reply: response.choices[0].message.content });
    } catch (error: any) {
        console.error("Chat Error:", error);
        return NextResponse.json({ error: error.message }, { status: 500 });
    }
}
