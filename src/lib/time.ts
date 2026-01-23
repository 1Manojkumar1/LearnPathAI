export function parseDurationToMinutes(duration: string | null): number {
    if (!duration) return 0;

    const lower = duration.toLowerCase();
    let minutes = 0;

    // Simple regex parsers
    // Matches: "30 mins", "1 hour", "1.5 hours", "45 min"

    // Hours
    const hourMatch = lower.match(/(\d+(\.\d+)?)\s*hour/);
    if (hourMatch) {
        minutes += parseFloat(hourMatch[1]) * 60;
    }

    // Minutes
    // Only add minutes if it's explicitly stated (to avoid double counting if string is like "1 hour 30 mins")
    // But our AI currently outputs "X mins" or "Y hours".
    const minMatch = lower.match(/(\d+)\s*min/);
    if (minMatch) {
        minutes += parseInt(minMatch[1], 10);
    }

    // Fallback: if just a number, assume minutes
    if (!hourMatch && !minMatch) {
        const num = parseInt(duration);
        if (!isNaN(num)) return num;
    }

    return minutes;
}
