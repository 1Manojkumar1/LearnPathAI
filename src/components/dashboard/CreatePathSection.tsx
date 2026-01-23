"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Loader2, Sparkles, ArrowRight } from "lucide-react";

export function CreatePathSection() {
    const [topic, setTopic] = useState("");
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const router = useRouter();

    const handleCreate = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!topic.trim()) return;

        setLoading(true);
        setError(null);
        try {
            const res = await fetch("/api/generate-path", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ topic }),
            });

            const data = await res.json();
            if (!res.ok) throw new Error(data.error || "Failed to generate path");

            setTopic("");
            router.refresh();
        } catch (err: any) {
            console.error(err);
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="bg-zinc-900 rounded-lg shadow-none-none sm:p-6 p-4 border border-emerald-900/30">
            <div className="md:flex md:items-center md:justify-between">
                <div className="md:w-0 md:flex-1">
                    <h2 className="text-lg font-semibold leading-6 text-white flex items-center gap-2">
                        <Sparkles className="h-5 w-5 text-emerald-500" />
                        Generate a New Learning Path
                    </h2>
                    <p className="mt-1 text-sm text-gray-500">
                        What do you want to learn today? AI will structure it for you.
                    </p>
                </div>
            </div>
            <form onSubmit={handleCreate} className="mt-5 sm:flex sm:items-center">
                <div className="w-full sm:max-w-md">
                    <label htmlFor="topic" className="sr-only">Topic</label>
                    <input
                        type="text"
                        name="topic"
                        id="topic"
                        className="block w-full rounded-md border-0 py-2.5 text-white shadow-none-none-none ring-1 ring-inset ring-zinc-700 placeholder:text-gray-500 focus:ring-2 focus:ring-inset focus:ring-emerald-600 sm:text-sm sm:leading-6 pl-3"
                        placeholder="e.g. 'Advanced React Patterns' or 'Italian Cooking'"
                        value={topic}
                        onChange={(e) => setTopic(e.target.value)}
                        disabled={loading}
                    />
                </div>
                <button
                    type="submit"
                    disabled={loading || !topic.trim()}
                    className="mt-3 inline-flex w-full items-center justify-center rounded-md bg-emerald-600 px-3 py-2.5 text-sm font-semibold text-white shadow-none-none-none hover:bg-emerald-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-600 sm:ml-3 sm:mt-0 sm:w-auto disabled:opacity-70"
                >
                    {loading ? (
                        <>
                            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                            Generating...
                        </>
                    ) : (
                        <>
                            Generate Path
                            <ArrowRight className="ml-2 h-4 w-4" />
                        </>
                    )}
                </button>
            </form>
            {error && (
                <p className="mt-2 text-sm text-red-600 bg-red-50 p-2 rounded border border-red-100">
                    Error: {error}. (Did you run the Supabase schema?)
                </p>
            )}
        </div>
    );
}

