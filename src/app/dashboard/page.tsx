import { createClient } from "@/lib/supabase/server";
import { CreatePathSection } from "@/components/dashboard/CreatePathSection";
import { PathCard } from "@/components/dashboard/PathCard";
import { AnalyticsSection } from "@/components/dashboard/AnalyticsSection";
import { DemoJokeButton } from "@/components/dashboard/DemoJokeButton";
import { Zap, Trophy } from "lucide-react";

export default async function DashboardPage() {
    const supabase = await createClient();
    const { data: { user } } = await supabase.auth.getUser();

    if (!user) return null;

    // Fetch paths
    const { data: paths } = await supabase
        .from("learning_paths")
        .select("*")
        .eq("user_id", user.id)
        .order("created_at", { ascending: false });

    // Fetch stats (mocked/placeholder for now if tables empty)
    const { data: streaks } = await supabase
        .from("streaks")
        .select("current_streak")
        .eq("user_id", user.id)
        .single();

    const { data: points } = await supabase
        .from("points")
        .select("total_points")
        .eq("user_id", user.id)
        .single();

    return (
        <div className="space-y-8">
            <div className="flex items-center justify-between">
                <h1 className="text-2xl font-bold tracking-tight text-white">Dashboard</h1>
                <DemoJokeButton />
            </div>

            {/* Stats */}
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                <div className="overflow-hidden rounded-lg bg-zinc-900 p-6 shadow-none-none border border-zinc-800 flex items-center space-x-4">
                    <div className="p-3 bg-orange-900/30 rounded-lg text-orange-400">
                        <Zap className="h-6 w-6" />
                    </div>
                    <div>
                        <dt className="truncate text-sm font-medium text-gray-500">Day Streak</dt>
                        <dd className="text-2xl font-bold tracking-tight text-white">{streaks?.current_streak || 0}</dd>
                    </div>
                </div>
                <div className="overflow-hidden rounded-lg bg-zinc-900 p-6 shadow-none-none border border-zinc-800 flex items-center space-x-4">
                    <div className="p-3 bg-yellow-900/30 rounded-lg text-yellow-400">
                        <Trophy className="h-6 w-6" />
                    </div>
                    <div>
                        <dt className="truncate text-sm font-medium text-gray-500">Total Points</dt>
                        <dd className="text-2xl font-bold tracking-tight text-white">{points?.total_points || 0}</dd>
                    </div>
                </div>
            </div>

            <AnalyticsSection />

            <CreatePathSection />

            <div>
                <h2 className="text-lg font-medium text-white mb-4">Your Learning Paths</h2>
                {paths && paths.length > 0 ? (
                    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                        {paths.map((path) => (
                            <PathCard key={path.id} path={path} />
                        ))}
                    </div>
                ) : (
                    <div className="rounded-lg border-2 border-dashed border-zinc-700 p-12 text-center">
                        <h3 className="mt-2 text-sm font-semibold text-white">No learning paths yet</h3>
                        <p className="mt-1 text-sm text-gray-500">Generate your first path above to get started!</p>
                    </div>
                )}
            </div>
        </div>
    );
}

