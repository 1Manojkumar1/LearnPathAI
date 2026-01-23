import { getRandomJoke } from "@/lib/jokes";
import { NextResponse } from "next/server";

export async function POST(request: Request) {
    try {
        const joke = getRandomJoke();
        return NextResponse.json({ joke });
    } catch (error: any) {
        console.error("Demo Joke Error:", error);
        return NextResponse.json({ error: error.message }, { status: 500 });
    }
}
