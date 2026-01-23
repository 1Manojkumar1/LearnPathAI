import { createClient } from "@/lib/supabase/server";
import Link from "next/link";
import { ArrowLeft, CheckCircle, Circle, PlayCircle } from "lucide-react";

export default async function PathDetailsPage({ params }: { params: { id: string } }) {
    const supabase = await createClient();
    const { id } = await params;

    const { data: path } = await supabase
        .from("learning_paths")
        .select("*")
        .eq("id", id)
        .single();

    if (!path) {
        return <div>Path not found</div>;
    }

    const { data: lessons } = await supabase
        .from("lessons")
        .select("*, lesson_progress(completed)")
        .eq("path_id", id)
        .order("order_index", { ascending: true });

    return (
        <div className="max-w-4xl mx-auto">
            <div className="mb-6">
                <Link href="/dashboard" className="text-sm text-gray-500 hover:text-gray-900 flex items-center">
                    <ArrowLeft className="mr-1 h-4 w-4" />
                    Back to Dashboard
                </Link>
            </div>

            <div className="bg-white rounded-xl shadow-sm border p-8 mb-8">
                <div className="flex items-center justify-between mb-4">
                    <h1 className="text-3xl font-bold text-gray-900">{path.topic}</h1>
                    <span className="inline-flex items-center rounded-full bg-indigo-100 px-3 py-1 text-sm font-medium text-indigo-800">
                        {path.difficulty}
                    </span>
                </div>
                <p className="text-gray-600">{path.estimated_duration} estimated duration</p>
            </div>

            <div className="space-y-4">
                <h2 className="text-xl font-semibold text-gray-900">Lessons</h2>
                <div className="bg-white rounded-xl shadow-sm border divide-y">
                    {lessons?.map((lesson: any) => {
                        const isCompleted = lesson.lesson_progress?.[0]?.completed;
                        return (
                            <div key={lesson.id} className="p-6 flex items-start gap-4 hover:bg-gray-50 transition-colors relative">
                                <div className="mt-1">
                                    {isCompleted ? (
                                        <CheckCircle className="h-6 w-6 text-green-500" />
                                    ) : (
                                        <Circle className="h-6 w-6 text-gray-300" />
                                    )}
                                </div>
                                <div className="flex-1">
                                    <h3 className="text-lg font-medium text-gray-900">
                                        <Link href={`/dashboard/path/${path.id}/lesson/${lesson.id}`} className="focus:outline-none">
                                            <span className="absolute inset-0" aria-hidden="true" />
                                            {lesson.title}
                                        </Link>
                                    </h3>
                                    <p className="text-gray-500 mt-1">{lesson.description}</p>
                                    <div className="mt-2 text-sm text-indigo-600 font-medium">
                                        {lesson.estimated_time} • {lesson.outcome}
                                    </div>
                                </div>
                                <div className="self-center">
                                    <PlayCircle className="h-5 w-5 text-gray-400" />
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>
        </div>
    );
}
