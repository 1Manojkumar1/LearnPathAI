export const TOP_JOKES = [
    "Why do programmers prefer dark mode? Because light attracts bugs.",
    "Learning to code is like learning a new language, except the language changes every 6 months and nothing makes sense.",
    "A SQL query walks into a bar, walks up to two tables, and asks... 'Can I join you?'",
    "How many programmers does it take to change a light bulb? None, that's a hardware problem.",
    "Why did the learner bring a ladder to the library? Because they wanted to reach higher education.",
    "There are 10 types of people in the world: those who understand binary, and those who don't.",
    "Debugging is like being the detective in a crime movie where you are also the murderer.",
    "Why was the math book sad? Because it had too many problems.",
    "I told my computer I needed a break, and now it won't stop sending me Kit-Kat ads.",
    "Why did the Python programmer get rejected? He didn't have any class.",
    "A user interface is like a joke. If you have to explain it, it's not that good.",
    "Hardware: The part of a computer you can kick.",
    "Software: The part that doesn't work and you can't kick.",
    "The best way to get the right answer on the internet is not to ask a question; it's to post the wrong answer.",
    "Procrastinator's motto: I'll stop procrastinating... tomorrow.",
    "What is the most used language in programming? Profanity.",
    "Why do Java programmers wear glasses? Because they don't C#.",
    "Consistency is key. Even if you consistently fail, you're still consistent.",
    "I'm not lazy, I'm just on energy saving mode.",
    "Why did the student eat his homework? Because the teacher said it was a piece of cake."
];

export function getRandomJoke() {
    const randomIndex = Math.floor(Math.random() * TOP_JOKES.length);
    return TOP_JOKES[randomIndex];
}
