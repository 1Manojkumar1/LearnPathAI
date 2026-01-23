import { createClient } from "@/lib/supabase/server";
import { openai } from "@/lib/ai";
import { NextResponse } from "next/server";

export async function POST(request: Request) {
    const supabase = await createClient();
    const { data: { user } } = await supabase.auth.getUser();

    if (!user) {
        return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { lessonId } = await request.json();

    try {
        // 1. Mark lesson as complete
        const { error: progressError } = await supabase
            .from("lesson_progress")
            .upsert({
                user_id: user.id,
                lesson_id: lessonId,
                completed: true,
                completed_at: new Date().toISOString()
            }, { onConflict: 'user_id,lesson_id' });

        if (progressError) throw progressError;

        // 2. Update Points (e.g. +100 points)
        // First get current points
        const { data: currentPoints } = await supabase
            .from("points")
            .select("*")
            .eq("user_id", user.id)
            .single();

        const newTotal = (currentPoints?.total_points || 0) + 100;

        const { error: pointsError } = await supabase
            .from("points")
            .upsert({
                user_id: user.id,
                total_points: newTotal,
                updated_at: new Date().toISOString()
            });

        if (pointsError) throw pointsError;

        // 3. Update Streak
        // Logic: If last activity was yesterday, increment. If today, do nothing. If older, reset to 1.
        const { data: streakData } = await supabase
            .from("streaks")
            .select("*")
            .eq("user_id", user.id)
            .single();

        const today = new Date().toISOString().split('T')[0];
        let newStreak = 1;

        if (streakData) {
            if (streakData.last_activity_date === today) {
                newStreak = streakData.current_streak; // Already active today
            } else {
                const lastDate = new Date(streakData.last_activity_date);
                const yesterday = new Date();
                yesterday.setDate(yesterday.getDate() - 1);
                const yesterdayStr = yesterday.toISOString().split('T')[0];

                if (streakData.last_activity_date === yesterdayStr) {
                    newStreak = streakData.current_streak + 1;
                } else {
                    newStreak = 1; // Broken streak
                }
            }
        }

        const { error: streakError } = await supabase
            .from("streaks")
            .upsert({
                user_id: user.id,
                current_streak: newStreak,
                last_activity_date: today,
                updated_at: new Date().toISOString()
            });

        if (streakError) throw streakError;

        // 4. Check for Joke Reward (Every 30 mins)
        // Only run this if we have an OpenAI Key
        let joke = null;
        if (process.env.OPENAI_API_KEY && process.env.OPENAI_API_KEY !== 'placeholder') {
            const { data: todaysProgress } = await supabase
                .from("lesson_progress")
                .select("lesson_id, completed_at, lessons(estimated_time)")
                .eq("user_id", user.id)
                .gte("completed_at", today);

            let totalMinutes = 0;
            const parseTime = (str: string) => {
                if (!str) return 0;
                const s = str.toLowerCase();
                if (s.includes('hour')) return parseFloat(s) * 60;
                if (s.includes('min')) return parseFloat(s);
                return parseInt(s) || 0;
            };

            todaysProgress?.forEach((p: any) => {
                if (p.lessons?.estimated_time) {
                    totalMinutes += parseTime(p.lessons.estimated_time);
                }
            });

            // If totalMinutes is greater than 30, generate a joke.
            if (totalMinutes > 30) {
                const { getRandomJoke } = await import("@/lib/jokes");
                joke = getRandomJoke();
            }
        }

        return NextResponse.json({ success: true, points: newTotal, streak: newStreak, joke });

    } catch (error: any) {
        console.error("Progress Error:", error);
        return NextResponse.json({ error: error.message }, { status: 500 });
    }
}
