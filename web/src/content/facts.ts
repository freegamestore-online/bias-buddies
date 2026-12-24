import { starById } from "./stars";

export interface Reply {
  /** What the player says. */
  say: string;
  /** The answer. Playful, but never an opinion, feeling or plan of the star. */
  back: string;
}

export interface Clue {
  id: string;
  star: string;
  /** Checked against the Wikipedia article in `wiki` (default: the star's own). Never holds the star's name. */
  text: string;
  wiki?: string;
  /** A question to the player that follows from the clue. */
  ask?: string;
  replies?: Reply[];
}

/** What the mystery idol answers when the player asks. */
export interface Profile {
  kind: "solo" | "group";
  /** Debut year, with a group if that came first. Compares wrong guesses between K-pop stars, where a debut has one clear date. */
  year: number;
  who: string;
  from: string;
  debut: string;
}

const p = (kind: Profile["kind"], year: number, who: string, from: string, debut: string): Profile => ({ kind, year, who, from, debut });
const seoul = "We're based in Seoul, South Korea.";

export const PROFILES: Record<string, Profile> = {
  blackpink: p("group", 2016, "A group. There are four of us.", seoul, "We debuted in August 2016."),
  jisoo: p("solo", 2016, "Just one person in this chat. But I'm in a group of four as well.", "I was born in Gunpo, South Korea.", "I debuted with my group in 2016. My solo debut was in March 2023."),
  rose: p("solo", 2016, "Just one person in this chat. But I'm in a group of four as well.", "I was born in New Zealand.", "I debuted with my group in 2016. My solo debut was in March 2021."),
  twice: p("group", 2015, "A group. There are nine of us.", seoul, "We debuted in October 2015."),
  aespa: p("group", 2020, "A group. There are four of us.", seoul, "We debuted in November 2020."),
  ive: p("group", 2021, "A group. There are six of us.", seoul, "We debuted in December 2021."),
  lesserafim: p("group", 2022, "A group. There are five of us.", seoul, "We debuted in May 2022."),
  iu: p("solo", 2008, "Just one person.", "I was born in Seoul, South Korea.", "I debuted in September 2008."),
  gg: p("group", 2007, "A group. We started with nine members.", seoul, "We debuted in August 2007."),
  bts: p("group", 2013, "A group. There are seven of us.", seoul, "We debuted in June 2013."),
  seventeen: p("group", 2015, "A group, and a big one. There are thirteen of us.", seoul, "We debuted in May 2015."),
  straykids: p("group", 2018, "A group. There are eight of us.", seoul, "We debuted in March 2018."),
  exo: p("group", 2012, "A group. We started with twelve members.", seoul, "We debuted in April 2012."),
  shinee: p("group", 2008, "A group. We started with five members.", seoul, "We debuted in May 2008."),
  txt: p("group", 2019, "A group. There are five of us.", seoul, "We debuted in March 2019."),
  ateez: p("group", 2018, "A group. There are eight of us.", seoul, "We debuted in October 2018."),
  enhypen: p("group", 2020, "A group. There are six of us.", seoul, "We debuted in November 2020."),
  taylor: p("solo", 2006, "Just one person.", "I was born in Pennsylvania, in the US.", "My first album came out in October 2006."),
  billie: p("solo", 2015, "Just one person.", "I was born in Los Angeles, in the US.", "My first song went online in 2015."),
  ariana: p("solo", 2013, "Just one person.", "I was born in Florida, in the US.", "My first album came out in August 2013."),
  gaga: p("solo", 2008, "Just one person.", "I was born in New York City.", "My first album came out in August 2008."),
  olivia: p("solo", 2021, "Just one person.", "I was born in California, in the US.", "My first single came out in January 2021."),
  dua: p("solo", 2015, "Just one person.", "I was born in London, England.", "My first single came out in August 2015."),
  sabrina: p("solo", 2014, "Just one person.", "I was born in Pennsylvania, in the US.", "My first single came out in March 2014."),
  beyonce: p("solo", 2003, "Just one person now. I started out in a group.", "I was born in Houston, Texas.", "My first solo album came out in 2003."),
  psy: p("solo", 2001, "Just one person.", "I was born in Seoul, South Korea.", "My first full album came out in January 2001."),
  boa: p("solo", 2000, "Just one person.", "I was born in Guri, South Korea.", "My first album came out in August 2000."),
  coldplay: p("group", 2000, "A band. Four of us are on stage.", "We formed in London, England.", "We got together in 1997. Our first album came out in July 2000."),
  bruno: p("solo", 2010, "Just one person.", "I was born in Honolulu, Hawaii.", "My first album came out in 2010."),
  ed: p("solo", 2011, "Just one person.", "I was born in Halifax, England.", "My first studio album came out in 2011."),
  harry: p("solo", 2010, "Just one person now. I started out in a group.", "I was born in Redditch, England.", "My first solo single came out in April 2017."),
  adele: p("solo", 2008, "Just one person.", "I was born in London, England.", "My first album came out in 2008."),
};

const c = (star: string, key: string, text: string, ask?: string, replies?: [string, string][], wiki?: string): Clue => ({
  id: `${star}-${key}`,
  star,
  text,
  ...(ask && replies ? { ask, replies: replies.map(([say, back]) => ({ say, back })) } : {}),
  ...(wiki ? { wiki } : {}),
});

/** Every star's clues, from the hardest to the easiest. */
export const CLUES: Clue[] = [
  c("blackpink", "views", "One of our videos was the first by a K-pop group to pass a billion views.", "How often do you watch a video you love?", [
    ["Once is enough", "Quick and tidy. The replay button gets a rest."],
    ["Until I know the dance", "So, forty times. And twice in slow motion."],
    ["I just listen", "Eyes closed, volume up. Good too."],
  ]),
  c("blackpink", "album", "In 2022 we had the first album by a female Korean act to top the US album chart."),
  c("blackpink", "coachella", "We were the first female K-pop group to play Coachella, in 2019. In 2023 we came back as the first Asian act to headline it.", "Desert festival or arena show, which would you pick?", [
    ["Festival, all day", "Then bring water, a hat and good shoes."],
    ["Arena, I like a seat", "A seat nobody sits in once the lights go down."],
    ["My living room", "Best view, best snacks, no queue."],
  ]),
  c("blackpink", "blink", "Our fans' name is made of two colours squished together.", "What should people who like your taste be called?", [
    ["Something cute", "A cute name needs a cute lightstick."],
    ["Something scary", "Nobody is going to steal your seats."],
    ["No name, we're mysterious", "A secret fandom. That fits this chat."],
  ]),
  c("blackpink", "debut", "Our first two songs were \"Boombayah\" and \"Whistle\"."),

  c("jisoo", "sporty", "As a kid I played basketball and practised taekwondo.", "What did you do as a kid?", [
    ["Sports", "Then you'd survive a dance practice."],
    ["Music or dance", "It shows. You type with rhythm."],
    ["Games and snacks", "An athlete in a different discipline."],
  ]),
  c("jisoo", "million", "My first solo album was the first by a Korean female soloist to sell over a million copies.", "Do you still buy albums, or just stream?", [
    ["I buy them", "For the music. And definitely not for the photocards."],
    ["Streaming only", "Your shelf thanks you."],
    ["Only the special ones", "The grown-up answer."],
  ]),
  c("jisoo", "snowdrop", "My first leading role was in the drama Snowdrop.", "Do you watch dramas?", [
    ["Yes, too many", "One episode, and then it's suddenly 3 am."],
    ["Only the short ones", "Home by midnight. Very disciplined."],
    ["I like the songs in them", "Headphones on, then."],
  ]),
  c("jisoo", "flower", "My first solo album is called Me, and its big song was \"Flower\"."),

  c("rose", "audition", "I came first out of 700 people at an audition in 2012.", "700 people! What would you sing in that line?", [
    ["A big ballad", "Brave. High risk, high goosebumps."],
    ["Something fun", "Smart. The judges need a smile by number 400."],
    ["I'd run home", "Taxi for one. Understood."],
  ]),
  c("rose", "home", "I was born in Auckland and grew up in Australia.", "If you could live anywhere for one year, where?", [
    ["Seoul", "Lots of stages there. Good choice for this game."],
    ["Somewhere with a beach", "Sun, sea, headphones. That's a plan."],
    ["I like it here", "Happy at home. That's rare and lovely."],
  ]),
  c("rose", "ground", "The song that led my solo debut, \"On the Ground\", topped the Billboard Global 200."),
  c("rose", "apt", "One night in the studio I taught a Korean party game, and it became a song: \"APT.\"", "Are you a party game person?", [
    ["Yes, I get loud", "The neighbours know."],
    ["I keep the score", "Someone has to. Fair and square."],
    ["I guard the snacks", "The most important role."],
  ], "APT._(song)"),

  c("twice", "sixteen", "We were put together on a TV show called Sixteen.", "Survival shows: love them or too stressful?", [
    ["Love them", "Then you know how to read clues."],
    ["Too stressful", "This chat is much calmer. Nobody gets voted out."],
    ["Only the happy clips", "The correct way to protect your heart."],
  ]),
  c("twice", "name", "Our name is about touching your heart a second time: first through your ears, then through your eyes.", "Which one gets you first, the song or the video?", [
    ["The song", "Ears first. A headphones person."],
    ["The video", "Eyes first. The outfits, the sets, the pause button."],
    ["The dance", "A secret third way in: through the knees."],
  ]),
  c("twice", "once", "Our fans are called Once.", "Do you like a clever name or a simple one?", [
    ["Clever, with a story", "Good. Our own name has a story too."],
    ["Simple", "Say it, get it, done."],
    ["I just like the songs", "Straight to the point."],
  ]),
  c("twice", "tt", "The dances to our songs \"Cheer Up\" and \"TT\" became crazes and memes."),

  c("aespa", "whiplash", "In October 2024 we got our first top ten song on the Billboard Global 200.", "What's your kind of song when you need energy?", [
    ["Loud and fast", "The house gets cleaned in one chorus."],
    ["Bouncy and sweet", "Pure sugar. Works better than coffee."],
    ["Something calm", "Energy through peace. Very wise."],
  ]),
  c("aespa", "armageddon", "Our first studio album is called Armageddon."),
  c("aespa", "name", "Our name mixes the words avatar, experience and aspect.", "If you had an avatar, what would it look like?", [
    ["Just like me", "A classic. No notes."],
    ["Me but cooler", "Better jacket, same heart."],
    ["A cat", "Finally, someone who understands technology."],
  ]),
  c("aespa", "debut", "We debuted with \"Black Mamba\", and later came \"Next Level\" and \"Supernova\".", "What do you do when a song won't leave your head?", [
    ["Play it louder", "If you can't beat it, sing it."],
    ["Play another one", "Now there are two of them in there."],
    ["Hum it all day", "A free concert for the whole bus."],
  ]),

  c("ive", "circle", "Our first number one in South Korea has the word \"dive\" in its title."),
  c("ive", "name", "Our name is meant to make you think of the words \"I have\".", "Finish this: today, I have...", [
    ["Too much to do", "Then one thing at a time. Starting with this mystery."],
    ["A good feeling", "Hold on to it. It helps with guessing."],
    ["No idea what day it is", "It's guessing day."],
  ]),
  c("ive", "six", "We debuted with a song named after a number: \"Eleven\". But there are only six of us.", "How good is your memory?", [
    ["Great", "Handy. The clues in here add up."],
    ["Only for songs", "Every word of a chorus from ten years ago. Respect."],
    ["What was the question?", "Exactly."],
  ]),
  c("ive", "songs", "\"Love Dive\" and \"I Am\" both went to number one in South Korea."),

  c("lesserafim", "oyster", "There's a documentary series about the time before our debut. It's called \"The World Is My Oyster\".", "Is there something you trained at for years?", [
    ["Yes, and I still do it", "That's amazing. Keep going."],
    ["Yes, but I stopped", "It stays in you. In your posture, or your patience."],
    ["Napping", "Years of dedication. A true professional."],
  ]),
  c("lesserafim", "coachella", "We played Coachella in April 2024 and brought a brand new song: \"1-800-Hot-N-Fun\".", "New songs at a show: yes or no?", [
    ["Yes, surprise me", "You get to say you heard it first."],
    ["Only songs I know", "Then you can sing every word. Fair."],
    ["Both, please", "Half and half. Like a good pizza."],
  ]),
  c("lesserafim", "perfect", "Our song \"Perfect Night\" was number one in South Korea for six weeks."),
  c("lesserafim", "anagram", "Our name is an anagram. Mix up the letters and you get \"I'm fearless\".", "So, how fearless are you?", [
    ["Very", "Then guess with one clue next time."],
    ["Only on good days", "Good days count double."],
    ["I'm scared of moths", "No moths in this chat. Checked twice."],
  ]),

  c("iu", "fifteen", "I was 15 when I debuted, with a song called \"Lost Child\".", "What were you into at 15?", [
    ["Music, always", "Then this chat was made for you."],
    ["Games", "And here you are, playing one."],
    ["Let's not talk about it", "Say no more."],
  ]),
  c("iu", "dramas", "I act too. You may have seen me in Hotel del Luna or When Life Gives You Tangerines."),
  c("iu", "goodday", "One of my songs has three high notes in a row, and each one goes up a step. It's called \"Good Day\".", "Have you ever tried to sing a note like that?", [
    ["Yes. I failed", "The neighbours remember."],
    ["Yes! Nailed it", "Then why are you not on a stage right now?"],
    ["I lip-sync", "With full emotion. The face does half the work."],
  ]),
  c("iu", "name", "My stage name comes from \"I and You become one through music\". It's only two letters long.", "What do you like to talk about?", [
    ["Music", "Says the person in a chat about music. Checks out."],
    ["Food", "The other universal language."],
    ["Bad jokes", "The braver choice."],
  ]),

  c("gg", "youtube", "We won Video of the Year at the very first YouTube Music Awards, in 2013.", "What makes a music video great?", [
    ["The dance", "One good chorus move and the whole kitchen knows it."],
    ["The story", "Then you need theories, a corkboard and red string."],
    ["The outfits", "Pause, zoom, repeat."],
  ]),
  c("gg", "gee", "One of our songs was number one on Music Bank for nine weeks in a row.", "Nine weeks! What song could you hear for nine weeks?", [
    ["A pop classic", "It never gets old, it only gets louder."],
    ["The one I'm on now", "Current obsession. Noted."],
    ["None, I need new songs", "A playlist explorer."],
  ]),
  c("gg", "debut", "We debuted with \"Into the New World\"."),
  c("gg", "songs", "That nine-week number one has a three-letter title: \"Gee\"."),

  c("bts", "un", "In September 2018 we spoke at the United Nations General Assembly.", "One minute with the whole world listening. What's your topic?", [
    ["Be kind", "Short, strong, no notes needed."],
    ["Save the planet", "The planet says thanks."],
    ["Free snacks for all", "The room votes yes."],
  ]),
  c("bts", "wembley", "We were the first Asian act to sell out concerts at Wembley Stadium.", "Huge stadium or tiny club: where would you like to be?", [
    ["Huge stadium", "Bring binoculars and a big voice."],
    ["Tiny club", "Close enough to hear the shoes squeak."],
    ["On the stage", "Ha! Then start warming up."],
  ]),
  c("bts", "name", "Our Korean name means Bulletproof Boy Scouts.", "If you had to name a group, what's the vibe?", [
    ["Strong", "Bulletproof is taken. Waterproof is free."],
    ["Dreamy", "Something with \"moon\" in it. It's the law."],
    ["Silly", "The Soft Socks. Debut next spring."],
  ]),
  c("bts", "dynamite", "Our first song all in English was \"Dynamite\". It was also our first US number one.", "Does the language of a song matter to you?", [
    ["Not at all", "Singing along to sounds counts as singing."],
    ["I look up the lyrics", "The translation tab is always open."],
    ["I like to understand it", "Fair. Sometimes a good line is the whole song."],
  ]),
  c("bts", "army", "Our fans are called ARMY."),

  c("seventeen", "self", "People call us self-producing, because we help make our own songs and choreography.", "Are you more of a maker or more of a listener?", [
    ["Maker", "Then you know how long three minutes can take."],
    ["Listener", "Makers need you more than anything."],
    ["I have 40 unfinished ideas", "That's called a studio, not a mess."],
  ]),
  c("seventeen", "unesco", "In 2024 we became UNESCO's first Goodwill Ambassador for Youth.", "What would you be an ambassador for?", [
    ["Animals", "The dogs are proud. The cats are thinking about it."],
    ["Music lessons", "Every kid with a drum. Sorry, neighbours."],
    ["Naps", "Global naptime. A strong treaty."],
  ]),
  c("seventeen", "carat", "Our fans are called Carats, and our first EP was called 17 Carat."),
  c("seventeen", "math", "Our name is a sum: 13 members + 3 teams + 1 group.", "Hip-hop, vocal or performance: which team would you be in?", [
    ["Hip-hop", "Your verse is about breakfast. Decided."],
    ["Vocal", "You take the bridge."],
    ["Performance", "Bring knee pads."],
  ]),

  c("straykids", "mixtape", "We had an EP out before our official debut. It was called Mixtape.", "What's the first song on your mixtape?", [
    ["Something loud", "Nobody sleeps through track one."],
    ["Something that means a lot", "Then it's a letter with a beat."],
    ["I can't choose", "Then it's a very long tape."],
  ]),
  c("straykids", "nine", "Our first nine entries on the US album chart all went straight to number one.", "Nine in a row! What could you do nine times in a row?", [
    ["Press snooze", "A gifted athlete."],
    ["Play the same song", "The ninth time is the best one."],
    ["Lose my keys", "Check the fridge. Really."],
  ]),
  c("straykids", "oddinary", "Our album Oddinary went straight to number one in the US in 2022.", "Odd or ordinary: which one are you today?", [
    ["Odd", "Proudly. Two different socks."],
    ["Ordinary", "Ordinary days are underrated."],
    ["Both", "Then you already have the album title."],
  ]),
  c("straykids", "menu", "\"God's Menu\" is often called our signature song. Our fans are called Stay."),

  c("exo", "olympics", "We performed at the closing ceremony of the Winter Olympics in 2018.", "Opening ceremony or closing party?", [
    ["Opening", "Big drums, big flags, goosebumps."],
    ["Closing", "Everyone's relaxed and the medals are out."],
    ["Just the sports", "You're there for the curling. Respect."],
  ]),
  c("exo", "km", "When we debuted, we were split into two groups with one letter each: K and M.", "If there were two of you, what would the second one do?", [
    ["Come along everywhere", "Double the fun, and twice the shoes in the hallway."],
    ["Compete with me", "Practice at 3 am, then."],
    ["My chores", "Now that's using your head."],
  ]),
  c("exo", "name", "Our name comes from a word for a planet outside our solar system.", "Would you go to space?", [
    ["Tomorrow", "Pack a playlist. It's a long way."],
    ["If there's wifi", "No signal, no comeback news. Unthinkable."],
    ["Never", "Earth has dance studios and dumplings. Solid choice."],
  ]),
  c("exo", "growl", "\"Growl\" was our big breakthrough in 2013. \"Love Shot\" is ours too."),

  c("shinee", "name", "Our name is about receiving the light.", "What brightens up a bad day for you?", [
    ["Music", "Three minutes, and the room looks different."],
    ["Food", "Warm soup. It has never let anyone down."],
    ["My pet", "Obviously. The purest light there is."],
  ]),
  c("shinee", "lucifer", "The dance to our song \"Lucifer\" was nominated for an award in 2010."),
  c("shinee", "replay", "Our debut song was \"Replay\".", "Do you have a warm-up song?", [
    ["Yes, a fast one", "Straight in. Ankles of steel."],
    ["Yes, a slow one", "Stretch first, shine later. Smart."],
    ["I don't warm up", "Every dance teacher just felt a chill."],
  ]),
  c("shinee", "ring", "\"Ring Ding Dong\" is ours. And our name is a word for glowing, with extra letters at the end."),

  c("txt", "lolla", "In 2023 we were the first K-pop group to headline Lollapalooza."),
  c("txt", "chapter", "Our first records were chapters of a dream. The very first one was called Star.", "Do you listen to albums in order?", [
    ["Always", "The track list is there for a reason."],
    ["Shuffle", "You read the last page of books first, don't you."],
    ["Title track on repeat", "Forty plays a day. Very thorough."],
  ]),
  c("txt", "crown", "We debuted with a song called \"Crown\". Later came \"Blue Hour\" and \"Good Boy Gone Bad\"."),
  c("txt", "meaning", "Our name is about five people coming together under one dream, to build a better day after today.", "What's one small thing for a better day?", [
    ["Sleep earlier", "Says a person who's still texting."],
    ["Go for a walk", "Good one. Right after this mystery."],
    ["Clean my room", "Later. Always later."],
  ]),

  c("ateez", "treasure", "Our first EP was the start of a treasure hunt. It was called Treasure EP.1: All to Zero."),
  c("ateez", "coachella", "In 2024 we became the first K-pop boy group on the Coachella stage.", "Would you be in the front row or at the back?", [
    ["Front row", "Early queue, sore feet, best day ever."],
    ["Back, with space to dance", "Room for the full choreo. Genius."],
    ["Wherever the shade is", "Survival first. Also, sunscreen."],
  ]),
  c("ateez", "name", "Our name is about everything a teenager is, from A to Z.", "Pick one letter that says something about you.", [
    ["A, for ambitious", "Believable. You answered fast."],
    ["Z, for sleepy", "The most honest letter."],
    ["Q, for questions", "Then ask one! That's how this works."],
  ]),

  c("enhypen", "border", "Our first EP was called Border: Day One."),
  c("enhypen", "iland", "We came out of a 2020 TV show called I-Land.", "Would you go on a survival show?", [
    ["Yes!", "Someone should make you a banner. With glitter."],
    ["Only as a judge", "Arms folded, one eyebrow up."],
    ["Only if there's a buffet", "Then you're really there to win."],
  ]),
  c("enhypen", "hyphen", "Our name comes from a punctuation mark: the little line that joins two words.", "A punctuation mark as a band name. What's yours?", [
    ["Exclamation mark", "Loud! Short songs, big jumps!"],
    ["Question mark", "The perfect name for this game."],
    ["Three dots...", "That's just someone typing. But iconic."],
  ]),

  c("taylor", "farm", "As a kid I spent the holiday season on a Christmas tree farm.", "What's your perfect winter day?", [
    ["Snow and a walk", "Big coat, red nose, worth it."],
    ["A blanket and a film", "The blanket wins. The blanket always wins."],
    ["Somewhere hot", "Winter, but from a distance. Clever."],
  ]),
  c("taylor", "thirteen", "The number 13 keeps turning up in my career.", "Do you have a lucky number?", [
    ["Yes", "Keep it secret. That's how the luck stays in."],
    ["No, but I want one", "Take 27. It was just sitting there."],
    ["I don't believe in luck", "Practical. You bring the umbrella."],
  ]),
  c("taylor", "aoty", "I was the first artist to win the Grammy for Album of the Year four times.", "When you hear a great album, what do you do?", [
    ["Play it for everyone", "In the car, at full volume."],
    ["Keep it to myself", "A private treasure."],
    ["Buy it on vinyl", "Music you can hold."],
  ]),
  c("taylor", "eras", "My Eras Tour was the first concert tour ever to make one billion dollars.", "What do you spend on for a show?", [
    ["The best seat", "Close enough to see the shoes."],
    ["The merch", "A shirt you'll wear until it's a cloud."],
    ["The outfit", "Glue, sequins, 2 am. A classic."],
  ]),
  c("taylor", "shake", "\"Shake It Off\" is one of my US number ones."),

  c("billie", "choir", "I joined the Los Angeles Children's Chorus when I was eight.", "Were you ever in a choir?", [
    ["Yes!", "So you know the pain of standing very still in bad shoes."],
    ["I mouthed the words", "Every choir has one of you."],
    ["Only in the car", "The best acoustics in the world."],
  ]),
  c("billie", "grammys", "In 2020 I became the youngest person to win all four main Grammys in one year.", "Four trophies, one night. Where do you put them?", [
    ["On a shelf", "With tiny spotlights. Obviously."],
    ["In the bathroom", "A very fancy toothbrush holder."],
    ["In a box", "Humble. And very dusty."],
  ]),
  c("billie", "ocean", "My first song went up on SoundCloud in 2015. It's called \"Ocean Eyes\".", "Would you put a song of yours online?", [
    ["Yes, right now", "Upload first, panic later."],
    ["Only without my name", "A mystery artist. That fits this chat."],
    ["Never", "Then the shower keeps your secret."],
  ]),
  c("billie", "badguy", "\"Bad Guy\" was my US number one in 2019. \"Birds of a Feather\" is mine too."),

  c("ariana", "broadway", "Before pop, I was in a Broadway musical called 13.", "Are you a musicals person?", [
    ["Big time", "You burst into song in supermarkets. It shows."],
    ["Only the famous ones", "That still counts. Nobody checks the ticket."],
    ["Why are they singing?", "Because talking wasn't enough!"],
  ]),
  c("ariana", "cat", "I played a girl called Cat in the TV series Victorious.", "What do you watch when you're home sick?", [
    ["Old favourites", "Comfort telly and soup. The ancient medicine."],
    ["Something new", "Bold. Try not to sleep through the plot."],
    ["Music videos", "A person of culture."],
  ]),
  c("ariana", "glinda", "I play Glinda in the Wicked films.", "Pink or green?", [
    ["Pink", "With a bubble as public transport."],
    ["Green", "Misunderstood, and with a broom."],
    ["Both", "The diplomatic answer. You'd survive Oz."],
  ]),
  c("ariana", "rings", "\"Thank U, Next\" and \"7 Rings\" were both number one for me in the US."),

  c("gaga", "piano", "I started playing the piano when I was four.", "Do you play an instrument?", [
    ["Yes", "The cowbell? It's the cowbell, isn't it."],
    ["I used to", "It's still in your hands somewhere."],
    ["Only air guitar", "World class. No tuning required."],
  ]),
  c("gaga", "name", "My stage name comes from the title of an old rock song.", "Which song would you take your stage name from?", [
    ["A rock song", "Loud entrance. Smoke machine."],
    ["A sad song", "Dramatic! You walk on slowly and nobody breathes."],
    ["A kids' song", "Bold. The front row brings teddy bears."],
  ]),
  c("gaga", "monsters", "I call my fans Little Monsters.", "What kind of monster would you be?", [
    ["A friendly one", "Fluffy. Terrible at scaring people."],
    ["A cookie one", "No kitchen is safe."],
    ["One under the bed", "Lives rent free. Smart."],
  ]),
  c("gaga", "songs", "\"Poker Face\" and \"Bad Romance\" are mine. So is \"Shallow\", which won an Oscar."),

  c("olivia", "nini", "I starred in a show with a very long name. It has the word \"Musical\" in it twice.", "Do you like it when shows are about shows?", [
    ["Yes, it's fun", "A very sparkly onion."],
    ["Too confusing", "The title alone needs a map."],
    ["I'm here for the songs", "Always the right reason."],
  ]),
  c("olivia", "debut", "My very first single went straight in at number one in the US.", "Car songs: do you sing or do you listen?", [
    ["I sing", "Windows down, dignity gone. Correct."],
    ["I listen", "Looking out of the window like you're in the video."],
    ["I'm the DJ", "The hardest job in the car."],
  ]),
  c("olivia", "sour", "My first album is called Sour, and I won the Grammy for Best New Artist.", "Sweet or sour?", [
    ["Sweet", "Ice cream over lemons. Noted."],
    ["Sour", "A straight-faced lemon eater. A little scary."],
    ["Salty", "It's a personality."],
  ]),
  c("olivia", "license", "That first single was \"Drivers License\". \"Good 4 U\" and \"Vampire\" came later."),

  c("dua", "books", "I run a book club.", "What do you read?", [
    ["Novels", "A rainy Sunday, a blanket, chapter one."],
    ["Comics", "Pictures AND words. Efficient."],
    ["Song lyrics", "That's poetry with a beat. It counts."],
  ]),
  c("dua", "mermaid", "I played a mermaid in the Barbie film and sang \"Dance the Night\" for it.", "You're a mermaid for a day. What do you do?", [
    ["Swim very far", "No breaks, no goggles. Lovely."],
    ["Sing on a rock", "The classic. Mind the ships."],
    ["Complain about the cold", "A very honest mermaid."],
  ]),
  c("dua", "name", "My first name means \"love\" in Albanian.", "Does your name have a meaning?", [
    ["Yes, a nice one", "Keep it. It's a good thing to carry around."],
    ["No idea", "Look it up! It could be \"brave\". Or \"small hill\"."],
    ["I'd pick a new one", "Then this is your chance for a stage name."],
  ]),
  c("dua", "songs", "\"New Rules\" was my first UK number one, and \"Levitating\" was the biggest US song of 2021."),

  c("sabrina", "contest", "As a kid I put singing videos on YouTube, and I came third in an online singing contest.", "Is there an old video of you somewhere?", [
    ["Yes, and it's hidden", "The internet never forgets. But nobody's looking."],
    ["Yes, and it's great", "As it should be."],
    ["No, thankfully", "You escaped. Live your life."],
  ]),
  c("sabrina", "maya", "I played Maya in the TV series Girl Meets World.", "Would you rather be the lead or the funny one?", [
    ["The lead", "Main character walk. With soundtrack."],
    ["The funny one", "All the best lines and none of the crying."],
    ["The one with the cool room", "The set designer's favourite."],
  ]),
  c("sabrina", "please", "My first US number one was \"Please Please Please\"."),
  c("sabrina", "espresso", "My big song of April 2024 is named after a small, strong coffee.", "Coffee, tea or neither?", [
    ["Coffee", "Then you're one sip away from the answer."],
    ["Tea", "Calm. Warm. Judging everyone quietly."],
    ["Neither", "Running on pure talent, then."],
  ]),

  c("beyonce", "most", "No one has won more Grammys than me.", "If there was a Grammy for something you do daily, what?", [
    ["Best snack", "And the winner is... toast at midnight."],
    ["Best excuse", "\"I'm five minutes away.\" A classic hit."],
    ["Best singing in the shower", "Great echo. Emotional performance."],
  ]),
  c("beyonce", "aoty", "I won Album of the Year in 2025."),
  c("beyonce", "destiny", "I first got famous as the lead singer of a girl group.", "Would you rather be in a group or solo?", [
    ["In a group", "Harmonies and matching outfits."],
    ["Solo", "One name, one spotlight, one wind machine."],
    ["Behind the curtain", "The one who knows how the smoke machine works."],
  ]),
  c("beyonce", "songs", "\"Crazy in Love\", \"Halo\" and \"Single Ladies\" are mine."),

  c("psy", "counter", "One of my videos was so popular that YouTube had to upgrade its view counter.", "Are you a numbers person?", [
    ["Yes, I love stats", "Then watch your star rating up there."],
    ["Only for scores", "Scores are just stats with feelings."],
    ["Numbers scare me", "No counting needed here."],
  ], "Gangnam_Style"),
  c("psy", "billion", "In December 2012 I had the first YouTube video ever to reach a billion views.", "How many of those were you?", [
    ["At least ten", "Thank you for your contribution to history."],
    ["A hundred", "You and one very tired speaker."],
    ["Zero. Is that bad?", "It's rare! A statistical wonder."],
  ], "Gangnam_Style"),
  c("psy", "horse", "My most famous dance looks like riding a horse.", "Can you do the horse dance?", [
    ["Yes, perfectly", "Then you must know the answer."],
    ["I try", "Trying is ninety per cent of the horse dance."],
    ["Never in public", "But in private... Aha."],
  ], "Gangnam_Style"),
  c("psy", "gangnam", "That song is about the lifestyle in a part of Seoul called Gangnam.", undefined, undefined, "Gangnam_Style"),

  c("boa", "audition", "I was discovered at 11, at an audition that wasn't even mine. I had only come along.", "Have you ever been lucky by accident?", [
    ["Yes, once", "The best stories start with \"I was just there for the snacks\"."],
    ["All the time", "Then guess now. Go on."],
    ["Not yet", "Keep going along to things!"],
  ]),
  c("boa", "thirteen", "I was 13 when my first album came out.", "What were you doing at 13?", [
    ["School and sleeping", "Two full-time jobs."],
    ["Making music", "An early start!"],
    ["Nobody knows", "Another mystery person in this chat."],
  ]),
  c("boa", "oricon", "In 2002 I had the first album by a Korean artist to debut at number one in Japan. It's called Listen to My Heart.", "Being first at something: how does that feel?", [
    ["Great", "Write the date down. Firsts deserve a date."],
    ["Scary", "Firsts always are. The second person has it easy."],
    ["I'm happy being third", "A medal, and no pressure. Clever."],
  ]),
  c("boa", "queen", "I'm often called the Queen of K-pop. \"No. 1\" and \"Only One\" are two of my songs."),

  c("coldplay", "starfish", "We used to be called Big Fat Noises. And Starfish.", "Which name would you have kept?", [
    ["Big Fat Noises", "The posters would have been wonderful."],
    ["Starfish", "Calm, salty, five arms. Good for a drummer."],
    ["Neither", "Sensible. The new one worked out fine."],
  ]),
  c("coldplay", "wristbands", "Glowing wristbands at concerts? We were the first artists to use them in our shows.", "Lights in the crowd: magic or distracting?", [
    ["Magic", "Fifty thousand little lights. Hard to argue."],
    ["Distracting", "Fair. Eyes on the stage."],
    ["I want to keep the wristband", "It'll live in a drawer forever."],
  ]),
  c("coldplay", "glasto", "We've headlined Glastonbury five times. That's the record.", "Would you camp at a festival?", [
    ["Yes, mud and all", "Boots on. You're ready."],
    ["Only with a real bed", "So, a hotel. That's allowed."],
    ["I'd watch from home", "Dry socks, great sound. No shame."],
  ]),
  c("coldplay", "songs", "\"Yellow\" and \"Viva la Vida\" are ours."),

  c("bruno", "nickname", "I've had my nickname since I was two.", "Do you have a nickname from when you were little?", [
    ["Yes, and it's awful", "Those are the ones that stick."],
    ["Yes, a cute one", "Keep it. Cute ones are rare."],
    ["No", "An open position, then."],
  ]),
  c("bruno", "four", "At four I was already on stage in Hawaii, five days a week.", "What could you do five days a week?", [
    ["Sing", "Then your neighbours have a season ticket."],
    ["Sleep in", "A dream schedule. Literally."],
    ["Eat pizza", "A strong and simple plan."],
  ]),
  c("bruno", "halftime", "I headlined the Super Bowl halftime show in 2014."),
  c("bruno", "songs", "\"Just the Way You Are\" is mine. So is \"Locked Out of Heaven\"."),

  c("ed", "thrones", "I popped up in an episode of Game of Thrones in 2017.", "Which show would you sneak into for one scene?", [
    ["A fantasy one", "Third villager from the left. A star is born."],
    ["A K-drama", "You drop an umbrella and change the whole plot."],
    ["A cooking show", "Just for the tasting."],
  ]),
  c("ed", "loop", "I play huge shows with just a guitar and a loop pedal, building each song layer by layer.", "Would you be brave enough to be on stage alone?", [
    ["Yes", "Just you and the lights."],
    ["Only with a band", "And someone to blame for wrong notes."],
    ["Only with a loop pedal", "Then you're never alone."],
  ]),
  c("ed", "maths", "I named albums after maths signs: plus, multiply and divide.", "Did you like maths at school?", [
    ["Yes", "Then add up the clues."],
    ["No", "No sums needed here. Just a name."],
    ["I liked the breaks", "Subtraction of lessons. Also maths."],
  ]),
  c("ed", "songs", "\"Shape of You\", \"Perfect\" and \"Thinking Out Loud\" are mine."),

  c("harry", "bakery", "Before I was famous, I worked in a bakery.", "What was your first job?", [
    ["Food or a shop", "If you know the lunch rush, you can survive anything."],
    ["I haven't had one yet", "Aim for a bakery. The smell alone is a bonus."],
    ["Something strange", "Those make the best stories."],
  ]),
  c("harry", "solo", "I auditioned for The X Factor alone in 2010, and left it in a group.", "Do you work better alone or in a team?", [
    ["Alone", "Headphones on, door closed."],
    ["In a team", "More ideas, more biscuits."],
    ["Alone, near people", "The café method. A real thing."],
  ]),
  c("harry", "vogue", "In 2020 I was the first man to be on the cover of Vogue on his own.", "You're on a magazine cover. What are you wearing?", [
    ["Something very sparkly", "The camera needs sunglasses."],
    ["My oldest jumper", "Comfort is a look."],
    ["A huge hat", "Nobody behind you can see. Iconic."],
  ]),
  c("harry", "asitwas", "\"As It Was\" was number one in the US for 15 weeks. \"Watermelon Sugar\" is mine too.", "What's the longest you've been stuck on one song?", [
    ["A whole summer", "And now it smells like sunscreen."],
    ["One day", "A quick, intense friendship."],
    ["I'm stuck right now", "It'll let you go when it's ready."],
  ]),

  c("adele", "myspace", "My demo was up on Myspace before my first album came out.", "Do you show people the things you make?", [
    ["Right away", "Still wet paint. Brave."],
    ["Only when it's perfect", "So, in about nine years."],
    ["I keep them in a drawer", "A very talented drawer."],
  ]),
  c("adele", "nineteen", "My first album has a number for a name: my age when I wrote many of the songs.", "If this year of your life was an album, what's it called?", [
    ["Something hopeful", "Track one is birdsong."],
    ["Something tired", "Deluxe edition: Still Tired."],
    ["Just the number", "Clean. Easy to file."],
  ]),
  c("adele", "skyfall", "I won an Oscar for a film song. It's called \"Skyfall\"."),
  c("adele", "songs", "\"Rolling in the Deep\", \"Someone like You\" and \"Hello\" are mine."),
];

export const clueById = new Map(CLUES.map((x) => [x.id, x]));
export const cluesOf = (star: string) => CLUES.filter((x) => x.star === star);
export const clueWiki = (x: Clue) => x.wiki ?? starById.get(x.star)!.wiki;
