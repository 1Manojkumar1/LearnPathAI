import Link from "next/link";
import { BookOpen, Clock, ChevronRight } from "lucide-react";

interface PathCardProps {
    path: {
        id: string;
        topic: string;
        difficulty: string;
        estimated_duration: string | null;
        status: string;
        // We might add progress here later
    };
}

export function PathCard({ path }: PathCardProps) {
    return (
        <Link
            href={`/dashboard/path/${path.id}`}
            className="group relative flex flex-col overflow-hidden rounded-lg border bg-zinc-900 shadow-none-none-none hover:shadow-none-none-md transition-shadow-none-none"
        >
            <div className="p-6 flex-1">
                <div className="flex items-center justify-between">
                    <span className="inline-flex items-center rounded-full bg-emerald-900/20 px-2 py-1 text-xs font-medium text-emerald-400 ring-1 ring-inset ring-indigo-700/10">
                        {path.difficulty}
                    </span>
                    {path.estimated_duration && (
                        <span className="flex items-center text-xs text-gray-500">
                            <Clock className="mr-1 h-3 w-3" />
                            {path.estimated_duration}
                        </span>
                    )}
                </div>
                <h3 className="mt-4 text-lg font-semibold leading-6 text-white group-hover:text-emerald-500 transition-colors">
                    {path.topic}
                </h3>
                <p className="mt-2 text-sm text-gray-500 line-clamp-2">
                    Master {path.topic} with a structured curriculum designed for you.
                </p>
            </div>
            <div className="bg-zinc-950 px-6 py-4 flex items-center justify-between group-hover:bg-emerald-900/20 transition-colors">
                <span className="text-sm font-medium text-white group-hover:text-emerald-400">
                    Continue Learning
                </span>
                <ChevronRight className="h-5 w-5 text-gray-500 group-hover:text-emerald-500 transition-colors" />
            </div>
        </Link>
    );
}

