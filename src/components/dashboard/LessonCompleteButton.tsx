"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { CheckCircle, Loader2 } from "lucide-react";
import { cn } from "@/lib/utils";

export function LessonCompleteButton({ lessonId, isCompleted }: { lessonId: string, isCompleted: boolean }) {
    const [loading, setLoading] = useState(false);
    const router = useRouter();

    const handleComplete = async () => {
        if (isCompleted) return;
        setLoading(true);
        try {
            const res = await fetch("/api/lesson-progress", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ lessonId }),
            });
            const data = await res.json();
            if (!res.ok) throw new Error("Failed to update progress");

            if (data.joke) {
                alert(`🎉 You've learned over 30 mins today! Here is a reward:\n\n"${data.joke}"`);
            }

            router.refresh();
        } catch (e) {
            console.error(e);
        } finally {
            setLoading(false);
        }
    };

    if (isCompleted) {
        return (
            <button disabled className="mt-8 flex w-full items-center justify-center gap-2 rounded-md bg-green-50 px-8 py-3 text-sm font-semibold text-green-700 cursor-default ring-1 ring-inset ring-green-600/20">
                <CheckCircle className="h-5 w-5" />
                Lesson Completed
            </button>
        );
    }

    return (
        <button
            onClick={handleComplete}
            disabled={loading}
            className={cn(
                "mt-8 flex w-full items-center justify-center gap-2 rounded-md px-8 py-3 text-sm font-semibold text-white shadow-none-none-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 transition-all",
                "bg-emerald-600 hover:bg-emerald-500 focus-visible:outline-emerald-600"
            )}
        >
            {loading ? (
                <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    Updating...
                </>
            ) : (
                "Complete Lesson"
            )}
        </button>
    );
}

