import { createClient } from "@/lib/supabase/server";
import { generateLearningPath } from "@/lib/ai";
import { NextResponse } from "next/server";

export async function POST(request: Request) {
    const supabase = await createClient();
    const { data: { user } } = await supabase.auth.getUser();

    if (!user) {
        return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { topic, goal } = await request.json();

    if (!topic) {
        return NextResponse.json({ error: "Topic is required" }, { status: 400 });
    }

    try {
        // 1. Generate Path via AI
        const pathData = await generateLearningPath(topic, goal || "");

        // 2. Save to Supabase
        const { data: path, error: pathError } = await supabase
            .from("learning_paths")
            .insert({
                user_id: user.id,
                topic: pathData.topic,
                difficulty: pathData.difficulty,
                estimated_duration: pathData.estimated_duration,
                status: "active"
            })
            .select()
            .single();

        if (pathError) throw pathError;

        // 3. Save Lessons
        const lessonsToInsert = pathData.lessons.map((lesson: any, index: number) => ({
            path_id: path.id,
            title: lesson.title,
            description: lesson.description,
            estimated_time: lesson.estimated_time,
            outcome: lesson.outcome,
            external_resources: lesson.external_resources,
            order_index: index
        }));

        const { error: lessonError } = await supabase
            .from("lessons")
            .insert(lessonsToInsert);

        if (lessonError) throw lessonError;

        return NextResponse.json({ success: true, pathId: path.id });

    } catch (error: any) {
        console.error("Path Creation Error:", error);
        return NextResponse.json({ error: error.message }, { status: 500 });
    }
}
