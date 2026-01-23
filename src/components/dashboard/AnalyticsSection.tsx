import { createClient } from "@/lib/supabase/server";
import { TrendingUp, Award, Calendar } from "lucide-react";
import { format, subDays, isSameDay, parseISO } from "date-fns";

export async function AnalyticsSection() {
    const supabase = await createClient();
    const { data: { user } } = await supabase.auth.getUser();

    if (!user) return null;

    // Fetch last 30 days of lesson completions
    const today = new Date();
    const thirtyDaysAgo = subDays(today, 30);

    const { data: progress } = await supabase
        .from("lesson_progress")
        .select("completed_at, lesson_id")
        .eq("user_id", user.id)
        .eq("completed", true)
        .gte("completed_at", thirtyDaysAgo.toISOString());

    // Aggregate Data
    const activityMap = new Map<string, number>();
    progress?.forEach((p) => {
        if (p.completed_at) {
            const day = format(parseISO(p.completed_at), "yyyy-MM-dd");
            activityMap.set(day, (activityMap.get(day) || 0) + 1);
        }
    });

    // Generate chart data for last 7 days
    const chartData = Array.from({ length: 7 }).map((_, i) => {
        const d = subDays(today, 6 - i);
        const key = format(d, "yyyy-MM-dd");
        return {
            day: format(d, "EEE"), // Mon, Tue...
            count: activityMap.get(key) || 0,
        };
    });

    const totalLessons = progress?.length || 0;

    // Simple "Streak Analysis"
    // Heuristic: If activity > 0 on weekend, mention it. Or just mention most active day.
    const daysOfWeek = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
    const dayCounts = new Array(7).fill(0);
    progress?.forEach(p => {
        if (p.completed_at) {
            dayCounts[parseISO(p.completed_at).getDay()]++;
        }
    });
    const maxDayIndex = dayCounts.indexOf(Math.max(...dayCounts));
    const mostActiveDay = totalLessons > 0 ? daysOfWeek[maxDayIndex] : "None";

    return (
        <div className="bg-zinc-900 rounded-lg shadow-none-none sm:p-6 p-4 border border-emerald-900/30 mb-8">
            <div className="flex items-center justify-between mb-6">
                <div>
                    <h2 className="text-lg font-semibold leading-6 text-white flex items-center gap-2">
                        <TrendingUp className="h-5 w-5 text-emerald-500" />
                        Learning Analytics
                    </h2>
                    <p className="mt-1 text-sm text-gray-500">
                        Your activity over the last 30 days
                    </p>
                </div>
                <div className="text-right hidden sm:block">
                    <span className="text-2xl font-bold text-emerald-500">{totalLessons}</span>
                    <p className="text-xs text-gray-500 uppercase tracking-wide">Lessons Completed</p>
                </div>
            </div>

            {/* Bar Chart (CSS) */}
            <div className="flex items-end justify-between h-32 gap-2 mb-8">
                {chartData.map((d, i) => {
                    const max = Math.max(...chartData.map(c => c.count), 1); // Avoid div/0
                    const height = `${(d.count / max) * 100}%`;
                    return (
                        <div key={i} className="flex-1 flex flex-col items-center gap-2 group">
                            <div className="w-full bg-zinc-800 rounded-t-sm relative h-full flex items-end overflow-hidden hover:bg-gray-200 transition-colors">
                                <div
                                    style={{ height }}
                                    className="w-full bg-emerald-900/200 hover:bg-emerald-600 transition-all rounded-t-sm min-h-[4px]"
                                />
                            </div>
                            <span className="text-xs text-gray-500 font-medium">{d.day}</span>
                        </div>
                    );
                })}
            </div>

            {/* Streak Analysis Insights */}
            <div className="bg-emerald-900/20 rounded-lg p-4 flex gap-4 items-start">
                <Award className="h-6 w-6 text-emerald-400 shrink-0 mt-0.5" />
                <div>
                    <h3 className="font-semibold text-indigo-900 text-sm">Streak Analysis</h3>
                    <p className="text-emerald-200 text-sm mt-1">
                        {totalLessons === 0
                            ? "Start completing lessons to see insights here!"
                            : `You seem to be most productive on ${mostActiveDay}s. Keep it up!`
                        }
                    </p>
                    {totalLessons > 0 && (
                        <p className="text-emerald-200 text-xs mt-2 opacity-80">
                            Tip: Consistency beats intensity. Try to do one small lesson every day.
                        </p>
                    )}
                </div>
            </div>
        </div>
    );
}

