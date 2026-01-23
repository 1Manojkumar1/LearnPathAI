export async function sendStreakBreakEmail(userEmail: string, parentEmail: string, streakLength: number) {
    // In a real app, use Resend, SendGrid, etc.
    console.log(`[MOCK EMAIL] To: ${parentEmail}`);
    console.log(`[MOCK EMAIL] Subject: Encourage ${userEmail}!`);
    console.log(`[MOCK EMAIL] Body: Your learner broke their ${streakLength} day streak. Encouragement needed!`);
}
