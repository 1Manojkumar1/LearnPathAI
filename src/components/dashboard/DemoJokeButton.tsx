"use client";

import { useState } from "react";
import { Laugh, Loader2 } from "lucide-react";

export function DemoJokeButton() {
    const [loading, setLoading] = useState(false);

    const handleGetJoke = async () => {
        setLoading(true);
        try {
            const res = await fetch("/api/demo-joke", { method: "POST" });
            const data = await res.json();

            if (data.joke) {
                alert(`🎉 Demo Joke Reward:\n\n"${data.joke}"`);
            } else {
                alert("Failed to get a joke. Check console.");
            }
        } catch (e) {
            console.error(e);
            alert("Error getting joke.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <button
            onClick={handleGetJoke}
            disabled={loading}
            className="inline-flex items-center gap-2 rounded-md bg-pink-100 px-3 py-2 text-sm font-semibold text-pink-700 hover:bg-pink-200 transition-colors"
            title="Test the 30-min reward feature"
        >
            {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Laugh className="h-4 w-4" />}
            Test Joke Reward
        </button>
    );
}

