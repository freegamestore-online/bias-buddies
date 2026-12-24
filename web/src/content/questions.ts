/** Questions the fans ask about the player. Answers are remembered and come up again later. */
export type MemKey = "nick" | "since" | "love" | "time" | "snack" | "pet" | "role" | "collect" | "mood" | "weather" | "concert";

export interface Option {
  value: string;
  say: string;
  back: string;
  /** How another fan, or a later chat, refers to it: "you ..." */
  recall: string;
}
export interface Question {
  key: Exclude<MemKey, "nick">;
  asks: [string, ...string[]];
  options: Option[];
}

export const QUESTIONS: Question[] = [
  { key: "since", asks: ["So how long have you been into this music?", "Tell me your fan story. New here, or a veteran?"], options: [
    { value: "new", say: "I'm pretty new", back: "Oh, you get to hear everything for the first time! I'm jealous.", recall: "you're new to all this" },
    { value: "years", say: "A few years", back: "Long enough to have opinions. Good.", recall: "you've been a fan for a few years" },
    { value: "forever", say: "Forever, basically", back: "A veteran! You've seen things. Haircuts, mostly.", recall: "you've been a fan forever" },
  ] },
  { key: "love", asks: ["What do you notice first in a song?", "What gets you? Voices, dance, words, videos?"], options: [
    { value: "vocals", say: "The voices", back: "One good harmony and you're gone.", recall: "you go for the voices" },
    { value: "dance", say: "The dance", back: "You watch the practice videos too, don't you.", recall: "you're here for the dance" },
    { value: "lyrics", say: "The lyrics", back: "A words person. You catch the sad line in the happy song.", recall: "you listen to the lyrics" },
    { value: "videos", say: "The videos", back: "Colours, sets, outfits. A feast.", recall: "you love a good music video" },
  ] },
  { key: "time", asks: ["Are you a morning person or a night person?", "When's your best hour?"], options: [
    { value: "morning", say: "Morning", back: "Birds, light, first song of the day.", recall: "you're a morning person" },
    { value: "night", say: "Night", back: "Everything sounds better after ten.", recall: "you're a night person" },
    { value: "neither", say: "Neither, I need a nap", back: "The secret third type. There are many of you.", recall: "you're a nap person" },
  ] },
  { key: "snack", asks: ["Very important: snacks. Sweet or salty?", "You're watching a concert at home. What's in the bowl?"], options: [
    { value: "sweet", say: "Something sweet", back: "Sugar for the encore. Smart.", recall: "you like sweet snacks" },
    { value: "salty", say: "Something salty", back: "Crunchy. As long as it's not during the ballad.", recall: "you like salty snacks" },
    { value: "both", say: "Both, mixed", back: "Chaos in a bowl. I understand you better now.", recall: "you mix sweet and salty snacks" },
  ] },
  { key: "pet", asks: ["Cats or dogs? Or something with fins?", "If your lightstick turned into an animal, which one?"], options: [
    { value: "cat", say: "Cat", back: "Independent, elegant, knocks things off tables.", recall: "you're a cat person" },
    { value: "dog", say: "Dog", back: "Loyal, loud, always happy to see you. A perfect fan.", recall: "you're a dog person" },
    { value: "fish", say: "Fish", back: "Calm and shiny. Excellent stage presence.", recall: "you're a fish person" },
  ] },
  { key: "role", asks: ["We're starting a group. What's your job in it?", "Imagine you debut tomorrow. What do you do on stage?"], options: [
    { value: "vocal", say: "Main vocal", back: "High note in the last chorus, please.", recall: "you'd be our main vocal" },
    { value: "dancer", say: "Main dancer", back: "Centre for the dance break. Done.", recall: "you'd be our main dancer" },
    { value: "rapper", say: "Main rapper", back: "Eight bars, no mercy.", recall: "you'd be our main rapper" },
    { value: "producer", say: "I produce everything", back: "The quiet power behind the group. Got it.", recall: "you'd produce our whole album" },
  ] },
  { key: "collect", asks: ["Do you collect anything?", "What does your shelf look like?"], options: [
    { value: "cards", say: "Photocards", back: "Sleeves or no sleeves? Don't answer. I can't take bad news.", recall: "you collect photocards" },
    { value: "vinyl", say: "Records or CDs", back: "Music you can hold. Lovely.", recall: "you collect records" },
    { value: "nothing", say: "Nothing, just playlists", back: "No dust, no boxes. A free person.", recall: "you only collect playlists" },
  ] },
  { key: "mood", asks: ["What kind of song fits you today?", "How's your day, in song form?"], options: [
    { value: "happy", say: "A happy one", back: "Good! Turn it up for the rest of us.", recall: "you were in the mood for happy songs" },
    { value: "calm", say: "A calm one", back: "Soft lights, slow beat. Nice.", recall: "you were in the mood for calm songs" },
    { value: "energetic", say: "A loud one", back: "Jumping it is. Mind the furniture.", recall: "you were in the mood for loud songs" },
    { value: "sad", say: "A sad one", back: "Then let's be gentle today. A sad song is good company.", recall: "you needed a sad song" },
  ] },
  { key: "weather", asks: ["Best weather for headphones?", "You're in the video. Is it sunny or raining?"], options: [
    { value: "sun", say: "Sunshine", back: "Windows open, volume up.", recall: "you like sunshine" },
    { value: "rain", say: "Rain", back: "Forehead on the bus window. Peak drama.", recall: "you like the rain" },
    { value: "snow", say: "Snow", back: "Big coat, slow song. Beautiful.", recall: "you like snow" },
  ] },
  { key: "concert", asks: ["Have you been to a big concert?", "Concerts: been to one, or still dreaming?"], options: [
    { value: "been", say: "Yes, I've been", back: "Then you know the moment just before the lights go down.", recall: "you've been to a big concert" },
    { value: "dream", say: "Not yet, but one day", back: "It'll happen. Start training your voice for the screaming.", recall: "you're still dreaming of your first big concert" },
    { value: "home", say: "I prefer the sofa", back: "Front row, no queue, own bathroom. Unbeatable.", recall: "you watch concerts from the sofa" },
  ] },
];
