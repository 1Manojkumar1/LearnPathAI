import { createClient } from "@/lib/supabase/server";
import { LessonCompleteButton } from "@/components/dashboard/LessonCompleteButton";
import Link from "next/link";
import { ArrowLeft, ExternalLink, Calendar } from "lucide-react";

export default async function LessonPage({
    params
}: {
    params: { id: string; lessonId: string }
}) {
    const supabase = await createClient();
    const { id, lessonId } = await params;

    // Fetch lesson data
    const { data: lesson } = await supabase
        .from("lessons")
        .select("*, lesson_progress(completed)")
        .eq("id", lessonId)
        .single();

    if (!lesson) return <div>Lesson not found</div>;

    const isCompleted = lesson.lesson_progress?.[0]?.completed || false;
    const resources = lesson.external_resources as any[] || [];

    return (
        <div className="max-w-3xl mx-auto">
            <div className="mb-6">
                <Link href={`/dashboard/path/${id}`} className="text-sm text-gray-500 hover:text-gray-900 flex items-center">
                    <ArrowLeft className="mr-1 h-4 w-4" />
                    Back to Path
                </Link>
            </div>

            <div className="bg-white rounded-xl shadow-sm border overflow-hidden">
                <div className="p-8">
                    <div className="flex items-center gap-2 text-sm text-indigo-600 font-medium mb-2">
                        <Calendar className="h-4 w-4" />
                        {lesson.estimated_time}
                    </div>
                    <h1 className="text-3xl font-bold text-gray-900 mb-4">{lesson.title}</h1>
                    <p className="text-lg text-gray-600 leading-relaxed mb-8">
                        {lesson.description}
                    </p>

                    <div className="bg-indigo-50 rounded-lg p-6 mb-8">
                        <h3 className="font-semibold text-indigo-900 mb-2">Learning Outcome</h3>
                        <p className="text-indigo-800">{lesson.outcome}</p>
                    </div>

                    {resources.length > 0 && (
                        <div className="mb-8">
                            <h3 className="font-semibold text-gray-900 mb-4">Resources</h3>
                            <ul className="space-y-3">
                                {resources.map((res: any, idx: number) => (
                                    <li key={idx}>
                                        <a
                                            href={res.url || "#"}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="flex items-center text-indigo-600 hover:text-indigo-500 hover:underline"
                                        >
                                            <ExternalLink className="h-4 w-4 mr-2" />
                                            {res.title || "External Link"}
                                        </a>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    )}

                    <LessonCompleteButton lessonId={lesson.id} isCompleted={isCompleted} />
                </div>
            </div>
        </div>
    );
}
