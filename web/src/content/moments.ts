import type { Beat, Choice } from "../game/types";
import type { FanId } from "./stars";

/** Small scripted stories with their own branches. `{group}` is the player's made-up group. */
export interface Moment {
  id: string;
  fan?: FanId;
  /** Friendship level needed. */
  level?: number;
  /** Only when the player already named a group (true) or has not (false). */
  group?: boolean;
  beat: Beat;
}

const b = (lines: string | string[], choices?: Choice[]): Beat => ({ lines: typeof lines === "string" ? [lines] : lines, ...(choices ? { choices } : {}) });
const c = (say: string, then: Beat | string, extra: Partial<Choice> = {}): Choice => ({ say, then: typeof then === "string" ? b(then) : then, ...extra });

const concept = (name: string): Beat =>
  b(`${name}! I can already hear the crowd. And what's the concept?`, [
    c("Cute and colourful", b(["Pastel everything. Bubbles. One of us trips and it becomes the choreography.", "Who does the first interview?"], [
      c("Me, I love talking", `Then it's four hours long and everybody loves it. ${name} forever.`),
      c("You do it", "I'll thank my mum, the snacks and you. In that order."),
    ])),
    c("Dark and dramatic", b(["Long coats. Fog. Nobody smiles until the encore.", "What's in the first teaser?"], [
      c("A door, slowly closing", "And forty theories by midnight. Perfect."),
      c("Just one candle", "Budget friendly AND mysterious. You're good at this."),
    ])),
    c("Retro", b(["Roller skates! I can't skate. That's fine, that's the comedy.", "Tape, vinyl or both?"], [
      c("Tape", "With handwriting on it. My heart."),
      c("Both, limited edition", "Sold out in nine seconds. We bought most of them."),
    ])),
  ]);

export const MOMENTS: Moment[] = [
  { id: "group", group: false, beat: b(["I've decided. We're starting a group.", "It needs a name. Quick, don't think."], [
    c("Midnight Snack", concept("Midnight Snack"), { set: { group: "Midnight Snack" } }),
    c("Lucky Socks", concept("Lucky Socks"), { set: { group: "Lucky Socks" } }),
    c("Velvet Thunder", concept("Velvet Thunder"), { set: { group: "Velvet Thunder" } }),
    c("The Plan Bs", concept("The Plan Bs"), { set: { group: "The Plan Bs" } }),
  ]) },
  { id: "tour", group: true, beat: b(["News about our group! {group} needs a first show.", "Where do we play?"], [
    c("A tiny club", b(["Forty people, all of them sweating, best night ever.", "Somebody shouts for an encore. We only have three songs. What now?"], [
      c("Play the first one again", "Louder and worse. They love it."),
      c("Tell jokes", "The drummer has already grabbed the microphone. Oh no."),
    ])),
    c("A huge stadium", b(["Straight to the stadium. No small talk. I like it.", "Our entrance: how?"], [
      c("From under the stage", "The lift gets stuck halfway. Only our heads are visible. Iconic."),
      c("From the sky", "I scream the whole way down. It's in tune, though."),
    ])),
    c("On a rooftop", b(["At sunset. With pigeons. The pigeons know the chorus.", "Do we tell anyone?"], [
      c("No, a surprise show", "Three windows open. Then thirty. Then the whole street."),
      c("Yes, everyone", "Then we need a bigger roof. I'll ask around."),
    ])),
  ]) },
  { id: "fanletter", group: true, level: 1, beat: b(["{group} got its first fan letter!", "It says: \"You're my second favourite.\" How do we answer?"], [
    c("Thank you so much", b("Classy. And a little photo inside. Signed by all of us?", [
      c("Yes, all of us", "Including the one who fell asleep on the envelope."),
      c("Just a heart", "Small and perfect."),
    ])),
    c("Who's the FIRST?", b("We need to know. For research. What if it's somebody we love?", [
      c("Then it's fine", "Then we write back: \"Good taste.\" Done."),
      c("We train harder", "New schedule: practice, nap, practice, revenge."),
    ])),
  ]) },
  { id: "setlist", beat: b(["Dream show time. You're in charge.", "How does it start?"], [
    c("Lights out, then one voice", b(["Goosebumps already.", "Middle of the show: calm or crazy?"], [
      c("Calm, phones in the air", "A whole sky of little lights. Good. I'm sniffing."),
      c("Crazy, everybody jumps", "The building feels it. The floor signs an apology."),
    ])),
    c("Confetti straight away", b(["Confetti FIRST? You're a menace. I love it.", "So what's left for the end?"], [
      c("More confetti", "They'll find it in their pockets for years."),
      c("One quiet song", "Loud start, soft landing. That's actually genius."),
    ])),
    c("With a dance battle", b(["No hello, no warning, just feet.", "Who wins?"], [
      c("The audience", "Everybody wins. My favourite kind of battle."),
      c("Me", "I had money on you. Good."),
    ])),
  ]) },
  { id: "thisthat", beat: b("Quick round! No thinking. Ballad or banger?", [
    c("Ballad", b("Okay, soft heart. Headphones or speakers?", [
      c("Headphones", b("Alone with the song. Window seat or aisle?", [c("Window", "Ballad, headphones, window. You're a music video."), c("Aisle", "Ballad, headphones, aisle. A practical romantic.")])),
      c("Speakers", b("The neighbours cry too. Early or late?", [c("Early", "Sad songs at sunrise. You're a mystery."), c("Late", "Of course. That's when the good ones work.")])),
    ])),
    c("Banger", b("Yes! Dance at home or dance outside?", [
      c("At home", b("Socks or shoes?", [c("Socks", "The slide! The danger! The coffee table!"), c("Shoes", "Serious. Grip. I respect the preparation.")])),
      c("Outside", b("Brave! Sunglasses?", [c("Always", "Then nobody can say it was you."), c("No, look at me", "Eye contact during the chorus. Terrifying. Fantastic.")])),
    ])),
  ]) },
  { id: "goodnews", beat: b(["Tell me one good thing from this week.", "It can be tiny."], [
    c("I heard a great song", "That's not tiny. That's the week saved."),
    c("Something nice happened", "Good. I'm happy for you. Really."),
    c("Not much, honestly", b("That happens. Want a joke, a fact or some peace and quiet?", [
      c("A joke", "Why did the microphone go to school? It wanted to be a little more outspoken."),
      c("A fact", "On it. Facts are my love language.", { go: "fact" }),
      c("Peace and quiet", "Then we'll just sit here with our headphones on. Good company."),
    ])),
  ]) },
  { id: "advice", level: 1, beat: b("I need advice. If a friend loves a song you can't stand, do you tell them?", [
    c("Yes, kindly", b("And if they ask why?", [c("I tell the truth", "Brave and gentle. A good mix."), c("I blame the drums", "The poor drums. Always the drums.")])),
    c("Never", b("So you suffer in silence, song after song?", [c("With a smile", "That's true friendship. Someone give you a medal."), c("I start liking it", "It happens! By the sixth time you know all the words.")])),
  ]) },
  { id: "timecapsule", level: 2, beat: b("Let's bury a time capsule. One song goes in. Which kind?", [
    c("The song of this year", b("Smart, they'll know exactly when we were. And what do we write on the note?", [c("\"Play it loud\"", "Short. Clear. Future people will understand."), c("\"We were happy\"", "Oh. That's lovely. I'll be quiet for a second.")])),
    c("The first song I loved", b("The very first! Do you still know every word?", [c("Every one", "Some things never leave. Good."), c("Only the chorus", "The chorus was always the important part.")])),
  ]) },

  { id: "nari-order", fan: "nari", beat: b("Help! A customer ordered \"something like a chorus\". What do I make?", [
    c("Something sweet", b("With cream on top! And the cup name? They said \"surprise me\".", [c("\"Main Character\"", "They took a photo of it. Success!"), c("Draw a heart", "They're coming back tomorrow. I can tell.")])),
    c("Something strong", b("Double shot, the drop comes at the end. They're drinking it now...", [c("And?", "They nodded in rhythm. We're geniuses."), c("I can't look", "You can look! They gave me a thumbs up!")])),
  ]) },
  { id: "nari-trade", fan: "nari", level: 1, beat: b("Someone wants to trade photocards. Theirs is rare. Mine is my comfort card. What do I do?", [
    c("Keep the comfort card", b("You're right. It's been through things with me. Should I still say something nice?", [c("Yes, compliment theirs", "Done! And now we're having coffee on Sunday."), c("Send a photo of yours", "They said \"okay, I understand\". True collectors.")])),
    c("Trade it", b("Oh. Oh no. My hand is shaking. Say something helpful.", [c("New card, new memories", "Okay. Okay! I'm doing it. ...It's so shiny."), c("Wait, don't!", "THANK YOU. I put it back. My heart was in my ears.")])),
  ]) },
  { id: "theo-lamp", fan: "theo", beat: b(["Bad news. The lamp broke.", "The one that dances centre in my crew. We film tomorrow."], [
    c("Use a chair", b("The chair is very stiff, but the timing is okay. What do we call it?", [c("Chairman", "I hate how good that is."), c("The new member", "The comments are going to be wild.")])),
    c("Repair it", b("I have tape and confidence. Mostly tape. Hold on...", [c("Careful!", "It lives! It leans a bit. That's its style now."), c("Film the repair", "Behind the scenes content. You should be our manager.")])),
  ]) },
  { id: "theo-move", fan: "theo", level: 1, beat: b("I invented a move. Half turn, point at the ceiling, wobble. It needs a name.", [
    c("The Broken Lamp", b("Too soon. But yes. Where in the song does it go?", [c("The dance break", "Everyone will copy it. Everyone will wobble."), c("The very end", "Freeze on the wobble. Hard. Beautiful.")])),
    c("The Pigeon", b("It does look like a pigeon. I'm upset. I'm also keeping it.", [c("Add a head bob", "Oh, that made it so much better. And worse."), c("Do it in a row of seven", "Seven pigeons in sync. That's a full concept.")])),
  ]) },
  { id: "bex-customer", fan: "bex", beat: b("Someone's in the shop, humming a song they can't name. Badly. What do I do?", [
    c("Hum back", b("Now we're both humming. The cat has left. Next step?", [c("Ask for the words", "\"Something about love.\" Wonderful. That's only every song."), c("Put on a random record", "It was the one! Ten thousand records and it was the one!")])),
    c("Ask what year", b("\"When I had that blue car.\" Right. Very helpful.", [c("Ask about the car", "Twenty minutes later I know everything about the car. They bought three records."), c("Give up kindly", "I made tea. They remembered it at the door. They always do.")])),
  ]) },
  { id: "bex-cat", fan: "bex", level: 1, beat: b("The cat is sitting on the best record in the shop. A customer wants it.", [
    c("Move the cat", b("You've never had a cat. I have a scratch and he has moved one centimetre.", [c("Try with food", "Bribery. It worked. He has no principles."), c("Apologise to him", "He accepted. I think. He blinked.")])),
    c("Sell the cat's seat too", b("I told them the wait is about two hours. They sat down next to him.", [c("They get it", "They do. Good customer. He purred."), c("Offer them tea", "Now the three of us are listening to side A. Nice afternoon.")])),
  ]) },
  { id: "omar-fish", fan: "omar", beat: b("Experiment: does my fish Chorus prefer ballads or fast songs?", [
    c("Ballads", b("He swam eleven slow circles. Is that love?", [c("Definitely", "Hypothesis confirmed. I've written \"love\" in the cell."), c("Maybe he's asleep", "Fish sleep with their eyes open. This ruins the data.")])),
    c("Fast songs", b("Twenty-six laps in one chorus! A personal best.", [c("Give him a trophy", "A tiny one. He's ignoring it like a true star."), c("Play it again", "Twenty-seven. TWENTY-SEVEN. I need to sit down.")])),
  ]) },
  { id: "omar-sort", fan: "omar", level: 1, beat: b("How should I sort my whole music library? I have a free evening. And a problem.", [
    c("By colour of the cover", b("That's madness. I've started. There are so many blues. Where does silver go?", [c("With the greys", "Correct and a little sad."), c("Its own shelf", "Silver gets a shelf! It looks like the future.")])),
    c("By mood", b("I'd need a mood column. What are the moods?", [c("Happy, sad, dancing", "Three clean categories. Elegant."), c("Before and after coffee", "That's the most accurate system I've ever seen.")])),
  ]) },
];
