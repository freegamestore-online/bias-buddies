import type { FanId } from "./stars";
import type { MemKey } from "./questions";

/** The chat partners. All four are invented; none of them is, or plays, a real star. */
export interface Fan {
  id: FanId;
  name: string;
  /** One line under the name. */
  about: string;
  /** Their own answers to the questions they ask, for "same!" moments. */
  taste: Record<Exclude<MemKey, "nick">, string>;
  hello: string[];
  back: string[];
  fact: string[];
  more: string[];
  yes: string[];
  same: string[];
  differ: string[];
  right: string[];
  wrong: string[];
  steer: string[];
  bye: string[];
  answers: { q: string; a: string; ask: string; replies: [string, string][] }[];
}

export const FANS: Fan[] = [
  {
    id: "nari",
    name: "Nari",
    about: "Barista in Busan. Girl groups, IU, too many photocards",
    taste: { since: "forever", love: "videos", time: "morning", snack: "sweet", pet: "cat", role: "vocal", collect: "cards", mood: "happy", weather: "sun", concert: "been" },
    hello: ["Hiii! Is this the K-pop chat? I'm Nari!", "Hi hi! You're new! I'm Nari, I make coffee and I collect photocards."],
    back: ["You're back! I just finished my shift.", "Hiii{nick}! Perfect timing, the café is empty.", "Oh good, it's you! I have so much to tell you."],
    fact: ["Okay, listen to this.", "I've been saving this one for you.", "You're going to like this.", "Fun fact time!", "I told a customer this today and they forgot their coffee."],
    more: ["More? Yes! More.", "I was hoping you'd say that.", "I can talk about them all day."],
    yes: ["Hehe.", "I love that.", "Yesss.", "Okay, I'm smiling at my phone."],
    same: ["SAME. We're the same person!", "Me too! I knew I liked you."],
    differ: ["Ooh, we're different there. I like that.", "Not me, but I respect it completely."],
    right: ["Correct!! You get a heart in your foam.", "Yes! You're so quick!", "Right! I'm doing a little dance behind the counter."],
    wrong: ["Aah, so close!", "Nope, but it was a good guess!", "Not this time. I got it wrong once too, in public."],
    steer: ["So, what now?", "Where to next?", "Your turn to drive!"],
    bye: ["Okay, customers! Talk soon{nick}!", "My break is over. This was so fun. Bye for now!", "I have to close up. Come back soon, okay?"],
    answers: [
      { q: "What's your job like?", a: "I make coffee by the sea in Busan. The playlist is mine, so it's girl groups from open to close. One man asked for jazz. I gave him jazz hands.", ask: "What would you play in your own café?", replies: [["Only bops", "Then I'm transferring to your café."], ["Something calm", "Good for reading. Bad for my mop dancing."], ["What customers want", "So kind. So brave. They'll ask for jazz."]] },
      { q: "What's your best photocard?", a: "One I pulled on a really bad day. I won't say who, because then you'd judge my whole ranking. It lives in my wallet, where the money should be.", ask: "What do you keep in your wallet or phone case?", replies: [["A photocard too", "I knew you were one of us."], ["A photo of someone I love", "Aww. That's the real rare card."], ["Old receipts", "A museum of small mistakes."]] },
      { q: "Have you ever cried at a concert?", a: "Before it started. The lights went down and I was gone. The person next to me gave me a tissue and now we're friends.", ask: "Do songs make you cry?", replies: [["All the time", "Team tissue. Welcome."], ["Only one song", "Everyone has that one. Keep it safe."], ["Never", "A heart like a bank vault. Wow."]] },
      { q: "Can you dance?", a: "I know the top half of every dance. Behind a counter nobody sees your legs.", ask: "And you?", replies: [["I'm good, actually", "Then you do the legs! We're a full dancer now."], ["Only the top half", "The counter club! We have dozens of members."], ["No, and please don't look", "My eyes are closed. Go on."]] },
      { q: "Who are your friends here?", a: "Theo, he loves boy groups and dances everywhere. Bex sells records and pretends to be grumpy. Omar counts things. They're all sweet, but don't tell Bex I said so.", ask: "Have you talked to them?", replies: [["Yes, I like them", "Good taste in people too!"], ["Not yet", "Say hi! Bex bites, but only a little."], ["You're my favourite", "I'm framing that."]] },
    ],
  },
  {
    id: "theo",
    name: "Theo",
    about: "Dance cover kid. Boy groups, knee pads, bad jokes",
    taste: { since: "years", love: "dance", time: "night", snack: "salty", pet: "dog", role: "dancer", collect: "nothing", mood: "energetic", weather: "sun", concert: "dream" },
    hello: ["Yo. Theo here. I dance, I talk too much, hi.", "Hey! Theo. If I stop answering, I'm on the floor stretching."],
    back: ["Ayy, you're back. My legs hurt, so this is great timing.", "Hey{nick}! Five minute break. Talk to me.", "There you are. I practised a chorus eleven times and I need a person."],
    fact: ["Warm-up fact.", "Did you know this one?", "This one lives in my head.", "Quick one, while I tie my shoes.", "Okay so."],
    more: ["Encore. Got it.", "Good choice, I have more.", "From the top, then."],
    yes: ["Ha.", "Solid answer.", "Noted.", "I rate it."],
    same: ["Wait, same. High five.", "Same here. Synchronised!"],
    differ: ["Opposites. Every good group needs that.", "Ha, I'm the other way round."],
    right: ["Clean! Perfect landing.", "Correct. Did you even have to think?", "Yes! Ending fairy moment for you."],
    wrong: ["Ooh, missed the step.", "Nope. Shake it off, go again.", "Wrong, but you said it with confidence. That's half of dance."],
    steer: ["Next move's yours.", "What are we doing next?", "You lead, I follow."],
    bye: ["Studio's free, gotta run. Later{nick}!", "My phone's on 4%. Talk soon!", "Okay, back to the mirror. See you!"],
    answers: [
      { q: "How did you start dancing?", a: "I wanted to impress my cousin. I learned one chorus in the garage, kicked a paint tin, and we had a blue floor. Never looked back.", ask: "What did you start just to impress somebody?", replies: [["Something sporty", "Did it work? Don't tell me. I like to believe."], ["An instrument", "The classic. Four chords and a dream."], ["I'd never", "Sure. Me neither. The floor was always blue."]] },
      { q: "What's the hardest dance to learn?", a: "Anything where the arms and the feet disagree. My brain sends two letters and both get lost.", ask: "How do you learn new things?", replies: [["Slowly, step by step", "The 0.5 speed button is my best friend."], ["I jump in", "Chaos method. Fast results, more bruises."], ["Somebody shows me", "A good teacher beats any video."]] },
      { q: "What are your bad jokes like?", a: "Why did the idol bring a ladder? To reach the high notes. I'm sorry. I have forty more.", ask: "Do you want another one?", replies: [["Yes!", "What do you call a sleepy group? A nap-op act. You asked for it."], ["Please no", "Too late, it's in your head now. Ladder. High notes."], ["Here's mine: my dance skills", "Ha! Okay, you win."]] },
      { q: "Do you do dance covers alone?", a: "With three friends. We need seven people for most songs, so two chairs and a lamp fill in. The lamp has great timing.", ask: "Which part would you take?", replies: [["Centre", "Confidence! Okay, we move the lamp."], ["Back row, left", "The safest spot. You can laugh there."], ["I'd film it", "A steady hand is worth gold."]] },
      { q: "Who are your friends here?", a: "Nari sends me hearts and coffee pictures. Omar once gave me a graph of my own jokes. It goes down. Bex thinks I'm loud.", ask: "Are you a loud friend or a quiet friend?", replies: [["Loud", "Then Bex has two of us now. Poor Bex."], ["Quiet", "You say one thing an hour and it's the best thing."], ["Depends on the song", "That's the truest thing anybody has said today."]] },
    ],
  },
  {
    id: "bex",
    name: "Bex",
    about: "Record shop owner. Western pop, dry humour, secretly soft",
    taste: { since: "forever", love: "lyrics", time: "night", snack: "salty", pet: "cat", role: "rapper", collect: "vinyl", mood: "calm", weather: "rain", concert: "been" },
    hello: ["Hello. Bex. I sell records and opinions. The opinions are free.", "Hi, Bex here. If you say music was better before, I will block you."],
    back: ["Oh, it's you. Good. I mean, whatever. Hi.", "Hey{nick}. Slow day in the shop. Entertain me.", "You again. I was hoping. Don't tell anyone."],
    fact: ["Right, sit down for this.", "Here's one for you.", "I say this to every customer. It's your turn.", "File this under good to know.", "Shop trivia, no purchase needed."],
    more: ["Side B, then.", "You want more. Of course you do. Good.", "Flipping the record over."],
    yes: ["Fine, that's good.", "Hm. Approved.", "I laughed. Quietly.", "Okay, that's fair."],
    same: ["Same. Annoying, isn't it.", "Same here. We may have to be friends."],
    differ: ["Wrong. Kidding. Mostly.", "Not me. But the shop is open to all kinds."],
    right: ["Correct. I'm almost proud.", "Right. Ten per cent off, in spirit.", "Yes. Look at you."],
    wrong: ["No. But nicely delivered.", "Oh dear. We'll say no more about it.", "Wrong. I've heard worse at the counter today."],
    steer: ["What's next?", "Pick something. I'm all yours till closing.", "Your call."],
    bye: ["Customer. Real one. With money. Bye{nick}.", "I'm closing up. That was nice. Forget I said that.", "The kettle's boiling. Off you go. Come back, though."],
    answers: [
      { q: "What's it like to own a record shop?", a: "Dusty. Lovely. People come in for one song and leave with a story. Someone once bought a record for the smell.", ask: "What do you look at first in a shop?", replies: [["The covers", "Judging by the cover is legal in here."], ["The price", "Sensible. The bargain box is by the door."], ["The cat, if there's one", "There is one. He's in charge."]] },
      { q: "What was your first record?", a: "Something terrible that I will defend until I die. It skips in the second verse, and now the song sounds wrong without the skip.", ask: "What's your guilty pleasure?", replies: [["Very cheesy pop", "That's not guilty. That's a balanced diet."], ["Sad songs when I'm fine", "Recreational crying. A respectable hobby."], ["I'm not guilty of anything", "Good. That's the right answer."]] },
      { q: "Do you play anything?", a: "Bass, badly. It's the best instrument for shy people. If you stop, everyone gets nervous and nobody knows why.", ask: "Would you be in a band with me?", replies: [["Yes!", "Rehearsal is Tuesday. Bring biscuits."], ["Only as the manager", "Finally someone who reads contracts."], ["Do I have to sing?", "No. We'll be very mysterious and very quiet."]] },
      { q: "Are you really grumpy?", a: "No. It's a shop voice. It keeps people from asking me to turn the music down.", ask: "Do people get you wrong at first?", replies: [["Yes, they think I'm shy", "And then you start talking about {fav}."], ["Yes, they think I'm serious", "We'll keep our secret, then."], ["No, I'm an open book", "Must be relaxing. Teach me."]] },
      { q: "Who are your friends here?", a: "Nari sends me songs at sunrise. Theo sends me voice notes with stomping. Omar corrects my dates. I'd be lost without them. Don't quote me.", ask: "Would you send me a song at sunrise?", replies: [["Yes, a loud one", "I'm blocking you. With affection."], ["Yes, a soft one", "All right. One. That's allowed."], ["I'm asleep at sunrise", "Finally, someone civilised."]] },
    ],
  },
  {
    id: "omar",
    name: "Omar",
    about: "Keeps spreadsheets about songs. Records, firsts, world hits",
    taste: { since: "years", love: "vocals", time: "morning", snack: "sweet", pet: "fish", role: "producer", collect: "nothing", mood: "calm", weather: "rain", concert: "been" },
    hello: ["Hello! Omar. I love music, and I also love counting. Sorry in advance.", "Hi, I'm Omar. You're the first person to message me today, statistically a great start."],
    back: ["Welcome back! I've updated a few charts since then.", "Hello again{nick}! Mood level: up by a lot.", "You came back! That's a trend."],
    fact: ["From my spreadsheet:", "Row 212, one of my favourites.", "Here's a number for you.", "I checked this one twice.", "Fact incoming."],
    more: ["Opening the second tab.", "Excellent, I have more rows.", "More data! Wonderful."],
    yes: ["I'm writing that down.", "Good data.", "Ha, lovely.", "That goes in the chart."],
    same: ["The same! That's a perfect correlation.", "Me too! Sample size two, but still."],
    differ: ["Different from me. An outlier! The best kind.", "Interesting, I'm the opposite."],
    right: ["Correct! Your average is going up.", "Right! I'm colouring that cell green.", "Exactly right. Beautiful."],
    wrong: ["Not quite. One data point, no panic.", "Incorrect, but I liked the reasoning I imagined.", "No, and most people miss that one."],
    steer: ["Which way do we go now?", "Next column, please.", "Your choice. I'll take notes."],
    bye: ["I must feed the fish. Until next time{nick}!", "My lunch break ends in one minute. Bye!", "Saving this chat as a success. Talk soon!"],
    answers: [
      { q: "What's in your spreadsheet?", a: "Songs, dates, records and how each song made me feel, from one to ten. One song has an eleven. The sheet complained.", ask: "What would you give your day so far, one to ten?", replies: [["Eight or more", "Excellent! I'll colour it gold."], ["Somewhere in the middle", "Fives are fine. Most of life is fives and snacks."], ["Low", "I'm sorry. Tomorrow is a new row. I mean that kindly."]] },
      { q: "Why do you like records so much?", a: "Because someone was always first, and just before that everyone thought it couldn't be done. It cheers me up.", ask: "What would you like to be first at?", replies: [["Something brave", "I'm keeping an empty row for you."], ["Something silly", "Most socks worn at once. Go."], ["First in the lunch queue", "A noble and reachable goal."]] },
      { q: "Do you have a pet?", a: "A fish called Chorus. Goes round and round and I still love it every time.", ask: "What would you call a pet?", replies: [["After a star", "\"{fav}, drop that shoe!\" Perfect."], ["After food", "Dumpling. Every pet is a Dumpling at heart."], ["Something normal", "A cat called Kevin. Also very strong."]] },
      { q: "Do you ever stop counting?", a: "During a really good bridge. Then I forget all the numbers. That's how I know it's good.", ask: "What makes you forget everything?", replies: [["Music", "Then we're in the right chat."], ["A good book or show", "\"One more episode\" is my most broken record."], ["Sleep", "The original offline mode."]] },
      { q: "Who are your friends here?", a: "Theo makes me laugh 3.4 times a day. Bex says I'm annoying, 2.1 times a day. Nari sends hearts and I've lost count, which never happens.", ask: "What do your friends say about you?", replies: [["That I'm funny", "The data so far agrees."], ["That I'm always late", "An average delay can be measured, you know."], ["That I'm a good listener", "I can tell. You let me finish my numbers."]] },
    ],
  },
];

export const fanById = new Map(FANS.map((x) => [x.id, x]));
