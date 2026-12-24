import { type FanId, starById } from "./stars";

export interface Reply {
  /** What the player says. */
  say: string;
  /** How the fan reacts. */
  back: string;
}

export interface Fact {
  id: string;
  star: string;
  /** Checked against the Wikipedia article in `wiki` (default: the star's own). */
  text: string;
  wiki?: string;
  ask: string;
  replies: [Reply, Reply, ...Reply[]];
  quiz?: { q: string; right: string; wrong: [string, string] };
}

type Extra = { quiz?: [string, string, string, string]; wiki?: string };
const f = (star: string, key: string, text: string, ask: string, replies: [string, string][], extra: Extra = {}): Fact => ({
  id: `${star}-${key}`,
  star,
  text,
  ask,
  replies: replies.map(([say, back]) => ({ say, back })) as Fact["replies"],
  ...(extra.wiki ? { wiki: extra.wiki } : {}),
  ...(extra.quiz ? { quiz: { q: extra.quiz[0], right: extra.quiz[1], wrong: [extra.quiz[2], extra.quiz[3]] } } : {}),
});

export const FACTS: Fact[] = [
  // ---- Nari ----
  f("blackpink", "coachella", "BLACKPINK were the first female K-pop group to play Coachella, in 2019. Then in 2023 they came back as the first Asian act to headline it.", "Desert festival or arena show, which would you pick?", [
    ["Festival, all day", "Bring water and a hat and about nine friends. I respect it."],
    ["Arena, I like a seat", "A seat you will not sit in once. But yes, same."],
    ["My living room", "Best view, best snacks, no queue. Honestly undefeated."],
  ], { quiz: ["Who was the first Asian act to headline Coachella?", "BLACKPINK", "TWICE", "IVE"] }),
  f("blackpink", "blink", "BLACKPINK's fans are called Blinks. It's just \"black\" and \"pink\" squished together.", "What should people who like YOUR taste be called?", [
    ["Something cute", "A cute name needs a cute lightstick. I'm sketching one already."],
    ["Something scary", "Okay, intimidating. Nobody is stealing our seats."],
    ["No name, we're mysterious", "The secret fandom. I love that, and I will tell everyone."],
  ], { quiz: ["What are BLACKPINK's fans called?", "Blinks", "Carats", "Stays"] }),
  f("blackpink", "lisa", "At the audition in Thailand, Lisa was the only applicant who got through.", "How are you at auditions and interviews?", [
    ["I go blank", "Me too! I once introduced myself with the wrong name. My own name."],
    ["I actually enjoy them", "You're built different and I need lessons."],
    ["I'd rather be backstage", "Every stage needs someone brilliant behind it."],
  ], { quiz: ["Which BLACKPINK member was the only one to pass her audition in Thailand?", "Lisa", "Jennie", "Jisoo"] }),
  f("jisoo", "million", "Jisoo's first solo album, Me, came out in March 2023 with the song Flower. It was the first album by a Korean female soloist to sell over a million copies.", "Do you still buy albums, or do you just stream?", [
    ["I buy them", "For the music, and definitely not for the photocards. Sure. Same."],
    ["Streaming only", "Your shelf thanks you. My shelf is begging for help."],
    ["Only the special ones", "That's the grown-up answer. I don't know her."],
  ], { quiz: ["Which song led Jisoo's first solo album?", "Flower", "Gee", "Eleven"] }),
  f("jisoo", "sporty", "When Jisoo was a kid she played basketball and practised taekwondo.", "What did you do as a kid?", [
    ["Sports", "So you'd survive a dance practice. I would last one chorus."],
    ["Music or dance", "I knew it. You type like someone with rhythm."],
    ["Games and snacks", "An athlete in a different discipline."],
  ]),
  f("jisoo", "snowdrop", "Jisoo's first leading role was in the drama Snowdrop, which aired from 2021 to 2022.", "Singers who act: are you in?", [
    ["Yes, always", "Same. I watch the first episode for them and then I'm trapped for sixteen."],
    ["Only if they're good", "Fair. Tough judge. I'd fear your scorecards."],
    ["I miss the music", "You want the album back. I hear you."],
  ], { quiz: ["In which drama did Jisoo have her first leading role?", "Snowdrop", "Hotel del Luna", "Victorious"] }),
  f("rose", "audition", "Rosé came first out of 700 people at a 2012 audition in Sydney.", "700 people! What would you sing in that line?", [
    ["A big ballad", "Brave. High risk, high goosebumps."],
    ["Something fun", "Smart, the judges need a smile by number 400."],
    ["I'd run home", "I'd be in the taxi next to you."],
  ], { quiz: ["Rosé came first at a 2012 audition in which city?", "Sydney", "Bangkok", "London"] }),
  f("rose", "apt", "The song APT. comes from a Korean party game called Apartment. Rosé taught it to the studio crew, and then it became a song with Bruno Mars.", "Are you a party game person?", [
    ["Yes, I get loud", "I can hear it from here. You're on my team."],
    ["I keep the score", "Every group needs one. And they're always a little bit scary."],
    ["I guard the snacks", "The most important role. Don't let anyone tell you otherwise."],
  ], { quiz: ["What inspired the song APT.?", "A Korean party game", "A lost suitcase", "A TV cooking show"], wiki: "APT._(song)" }),
  f("rose", "home", "Rosé was born in Auckland, New Zealand, and grew up in Australia.", "If you could live anywhere for one year, where?", [
    ["Seoul", "Come! I'll show you the good photobooths."],
    ["Somewhere with a beach", "Sun, sea, headphones. That's a plan."],
    ["I like it here", "Someone who's happy at home. That's rare and lovely."],
  ], { quiz: ["Where was Rosé born?", "Auckland", "Seoul", "Honolulu"] }),
  f("twice", "sixteen", "TWICE were put together on a TV show called Sixteen, in 2015. Nine members made it.", "Survival shows: love them or too stressful?", [
    ["Love them", "I make a spreadsheet. With colours. Don't judge me."],
    ["Too stressful", "I watch from behind a cushion, so I understand."],
    ["Only the happy clips", "The correct way to protect your heart."],
  ], { quiz: ["Which TV show put TWICE together?", "Sixteen", "I-Land", "The X Factor"] }),
  f("twice", "name", "The name TWICE means they touch your heart two times: once through your ears and once through your eyes.", "Which one gets you first, the song or the video?", [
    ["The song", "Ears first. You're a headphones person, I can tell."],
    ["The video", "Eyes first! The outfits, the sets, I pause on every frame."],
    ["The dance", "A secret third thing. Hearts, but through the knees."],
  ], { quiz: ["TWICE's name says they touch hearts through the eyes and the...", "Ears", "Hands", "Stars"] }),
  f("twice", "once", "TWICE's fans are called Once. So Once and TWICE. It's so simple that it makes me happy.", "Do you like a clever name or a simple one?", [
    ["Clever, with a story", "Oh you'll love aespa and LE SSERAFIM then. Remind me."],
    ["Simple", "Say it, get it, love it. Agreed."],
    ["I just like the songs", "Straight to the point. Respect."],
  ], { quiz: ["What are TWICE's fans called?", "Once", "Blinks", "Little Monsters"] }),
  f("aespa", "name", "The name aespa mixes \"avatar\", \"experience\" and \"aspect\".", "If you had an avatar, what would it look like?", [
    ["Just like me", "A classic. No notes."],
    ["Me but cooler", "Better jacket, same heart."],
    ["A cat", "Finally, someone who understands technology."],
  ], { quiz: ["Which word is part of the name aespa?", "Avatar", "Autumn", "Atlas"] }),
  f("aespa", "whiplash", "aespa's Whiplash came out in October 2024 and was their first top ten song on the Billboard Global 200.", "What's your kind of song when you need energy?", [
    ["Loud and fast", "So we clean the house at the same speed."],
    ["Bouncy and sweet", "Pure sugar. Works better than coffee, and I sell coffee."],
    ["Something calm", "Energy through peace. Very wise, slightly suspicious."],
  ], { quiz: ["Which aespa song was their first top ten on the Billboard Global 200?", "Whiplash", "Black Mamba", "Supernova"] }),
  f("aespa", "debut", "aespa debuted in November 2020 with Black Mamba. There are four of them: Karina, Giselle, Winter and Ningning.", "Small group or big group, what do you like?", [
    ["Small, I can learn the names", "The practical choice. No flashcards needed."],
    ["Big, more is more", "You should talk to Theo. He'll bring up a group of thirteen."],
    ["Soloists", "One star, one spotlight. IU people understand this."],
  ], { quiz: ["What was aespa's debut song?", "Black Mamba", "Mama", "Crown"] }),
  f("ive", "name", "IVE's name is meant to make you think of \"I have\". They debuted in December 2021 with Eleven.", "Finish this: today, I have...", [
    ["Too much to do", "Then we do one thing at a time. Starting with this chat, obviously."],
    ["A good feeling", "Hold on to it! Put it in your pocket."],
    ["No idea what day it is", "It's chat with Nari day. Every day is."],
  ], { quiz: ["What was IVE's debut song?", "Eleven", "Flower", "Replay"] }),
  f("ive", "six", "IVE has six members: Gaeul, An Yujin, Rei, Jang Wonyoung, Liz and Leeseo.", "How long does it take you to learn a group's names?", [
    ["One video", "Show-off. I'm impressed."],
    ["A week", "Same, plus a few very embarrassing mix-ups."],
    ["I never do", "\"The one with the good hair\" is a valid system."],
  ], { quiz: ["How many members does IVE have?", "Six", "Nine", "Four"] }),
  f("lesserafim", "anagram", "LE SSERAFIM is an anagram! Mix up the letters and you get \"I'm fearless\".", "So, how fearless are you?", [
    ["Very", "Okay then, first in line for the rollercoaster. I'll hold the bags."],
    ["Only on good days", "That's everyone. Good days count double."],
    ["I'm scared of moths", "They're so unpredictable! This is a safe chat."],
  ], { quiz: ["Mix up the letters of LE SSERAFIM and you get...", "I'm fearless", "Slim safer", "Real family"] }),
  f("lesserafim", "kazuha", "Before LE SSERAFIM, Kazuha trained as a professional ballerina.", "Is there something you trained at for years?", [
    ["Yes, and I still do it", "That's amazing. Keep going, I'm clapping."],
    ["Yes, but I stopped", "It stays in you though. In your posture, or your patience."],
    ["Napping", "Years of dedication. A true professional."],
  ], { quiz: ["What did Kazuha of LE SSERAFIM train in before her debut?", "Ballet", "Fencing", "Figure skating"] }),
  f("lesserafim", "nile", "LE SSERAFIM played Coachella in April 2024, and Nile Rodgers joined them on stage.", "Surprise guests at a show: who do you hope for?", [
    ["A legend", "Someone your parents scream for too. Perfect."],
    ["Another idol", "The crossover of my dreams. I'd lose my voice."],
    ["Me, honestly", "\"And now please welcome {nick}!\" I'd cheer the loudest."],
  ]),
  f("iu", "name", "IU's stage name comes from \"I and You become one through music\".", "Isn't that a lovely idea? What brings people together for you?", [
    ["Music", "Says the person in a chat about music. Checks out."],
    ["Food", "The other universal language. Honey butter chips are its poetry."],
    ["Bad jokes", "I have so many. You'll regret telling me that."],
  ], { quiz: ["Whose stage name means \"I and You become one through music\"?", "IU", "IVE", "BoA"] }),
  f("iu", "goodday", "In IU's Good Day there are three high notes in a row, and each one goes up a step.", "Have you ever tried to sing a note like that?", [
    ["Yes. I failed", "We all did. The neighbours remember."],
    ["Yes! Nailed it", "Then why are you not on a stage right now?"],
    ["I lip-sync", "With full emotion, I hope. The face does half the work."],
  ], { quiz: ["Which IU song is known for three rising high notes?", "Good Day", "Lost Child", "Flower"] }),
  f("iu", "debut", "IU was 15 when she debuted, in 2008, with a song called Lost Child. She also starred in the drama Hotel del Luna in 2019.", "What were you into at 15?", [
    ["Music, always", "So this chat was destiny."],
    ["Games", "And your thumbs are still the fastest in town."],
    ["Let's not talk about it", "Say no more. The haircut. I understand."],
  ], { quiz: ["In which drama did IU star in 2019?", "Hotel del Luna", "Snowdrop", "Girl Meets World"] }),
  f("gg", "gee", "Girls' Generation's Gee was number one on Music Bank for nine weeks in a row.", "Nine weeks! What song could you hear for nine weeks?", [
    ["A pop classic", "It never gets old, it only gets louder."],
    ["The one I'm on now", "Current obsession! It's always the one we play until it breaks."],
    ["None, I need new songs", "A playlist explorer. You find them first and then tell the rest of us."],
  ], { quiz: ["Which song was number one on Music Bank for nine weeks in a row?", "Gee", "Eleven", "Growl"] }),
  f("gg", "youtube", "At the very first YouTube Music Awards, in 2013, Girls' Generation won Video of the Year with I Got a Boy.", "What makes a music video great?", [
    ["The dance", "One good chorus move and I'm practising in the kitchen."],
    ["The story", "Then you need theories, a corkboard and red string."],
    ["The outfits", "I pause, I zoom, I cry about my wardrobe."],
  ], { quiz: ["Who won Video of the Year at the first YouTube Music Awards?", "Girls' Generation", "Lady Gaga", "PSY"] }),

  // ---- Theo ----
  f("bts", "name", "BTS is short for Bangtan Sonyeondan. In English that's Bulletproof Boy Scouts.", "If you had to name a group, what's the vibe?", [
    ["Strong", "Bulletproof is taken. Waterproof is free though."],
    ["Dreamy", "Something with \"moon\" in it. It's the law."],
    ["Silly", "The Soft Socks. Debut next spring."],
  ], { quiz: ["What does Bangtan Sonyeondan mean?", "Bulletproof Boy Scouts", "Beyond the Stars", "Seven Brothers"] }),
  f("bts", "dynamite", "Dynamite was BTS's first song all in English. It made them the first all-South Korean act with a US number one single.", "Does the language of a song matter to you?", [
    ["Not at all", "Exactly. I sing along to sounds. Bad ones, but loud."],
    ["I look up the lyrics", "The translation tab is always open. I see you."],
    ["I like to understand it", "Fair. Sometimes a good line is the whole song."],
  ], { quiz: ["Which BTS song gave them their first US number one single?", "Dynamite", "No More Dream", "My Universe"] }),
  f("bts", "un", "In September 2018, BTS spoke at the United Nations General Assembly.", "One minute with the whole world listening. What's your topic?", [
    ["Be kind", "Short, strong, no notes needed."],
    ["Save the planet", "You have my vote and my reusable cup."],
    ["Free snacks for all", "Finally a politician I can believe in."],
  ], { quiz: ["Where did BTS give a speech in September 2018?", "The UN General Assembly", "The Olympics", "The Oscars"] }),
  f("bts", "debut", "BTS first performed on stage on June 13, 2013, with No More Dream.", "Early songs or new songs, which do you play more?", [
    ["Early ones", "The roots! You'd win an argument with my cousin."],
    ["The new ones", "Always moving. I like that."],
    ["All on shuffle", "Emotional chaos. The only honest way."],
  ], { quiz: ["What was BTS's debut song?", "No More Dream", "Dynamite", "Mama"] }),
  f("seventeen", "math", "SEVENTEEN has 13 members. The name is maths: 13 members + 3 teams + 1 group = 17.", "Would you be in the hip-hop, vocal or performance unit?", [
    ["Hip-hop", "So your verse is about breakfast, right? Mine would be."],
    ["Vocal", "You take the bridge. I'll hold the tissue box."],
    ["Performance", "Dance unit! See you at practice. Bring knee pads."],
  ], { quiz: ["How does SEVENTEEN get to 17?", "13 members, 3 teams, 1 group", "17 members", "16 members and a leader"] }),
  f("seventeen", "self", "People call SEVENTEEN self-producing because the members help make their own songs and choreography.", "Are you more of a maker or more of a listener?", [
    ["Maker", "Show me something you made one day. Seriously."],
    ["Listener", "Makers need you more than anything. Thank you for your service."],
    ["I have 40 unfinished ideas", "Same. It's called a studio, not a mess."],
  ]),
  f("seventeen", "unesco", "In 2024, SEVENTEEN became UNESCO's first Goodwill Ambassador for Youth.", "What would you be an ambassador for?", [
    ["Animals", "The dogs are proud. The cats are thinking about it."],
    ["Music lessons", "Every kid with a drum. Sorry, neighbours."],
    ["Naps", "Global naptime. I'd sign that treaty."],
  ], { quiz: ["Who became UNESCO's first Goodwill Ambassador for Youth in 2024?", "SEVENTEEN", "ATEEZ", "EXO"] }),
  f("straykids", "3racha", "Stray Kids has its own production team inside the group. It's called 3Racha: Bang Chan, Changbin and Han.", "You, me and one more in a producer trio. What's your job?", [
    ["Beats", "Good, because mine all sound like a washing machine."],
    ["Lyrics", "Put a line in about {fav}, please."],
    ["The name and the logo", "Branding is half the album. Hired."],
  ], { quiz: ["What is Stray Kids' own production team called?", "3Racha", "Trio X", "Lab 8"] }),
  f("straykids", "pick", "Bang Chan picked the members of Stray Kids himself, before the TV show was filmed.", "Could you pick a whole team like that?", [
    ["Yes, I'm good with people", "Leader energy. I'd audition for you."],
    ["I'd pick my friends", "Worst for discipline, best for life."],
    ["Too much pressure", "I can't even pick a pizza, so I get it."],
  ], { quiz: ["Which Stray Kids member picked the others?", "Bang Chan", "Han", "Changbin"] }),
  f("straykids", "oddinary", "Oddinary, from 2022, was Stray Kids' first album on the US Billboard 200. It went straight to number one.", "Odd or ordinary: which one are you today?", [
    ["Odd", "Proudly. Me too. Two different socks."],
    ["Ordinary", "Ordinary days are underrated."],
    ["Oddinary", "Look at you, getting the joke before I made it."],
  ], { quiz: ["Which album took Stray Kids to number one in the US for the first time?", "Oddinary", "Rosie", "Sour"] }),
  f("exo", "name", "EXO's name comes from \"exoplanet\", a planet outside our solar system.", "Would you go to space?", [
    ["Tomorrow", "I'll make the launch playlist. Four hours of build-up."],
    ["If there's wifi", "No signal, no comeback news. Unthinkable."],
    ["Never", "Earth has dance studios and dumplings. Solid choice."],
  ], { quiz: ["EXO's name comes from which word?", "Exoplanet", "Exotic", "Exit"] }),
  f("exo", "km", "When EXO debuted in April 2012 they were split in two: EXO-K and EXO-M, with a song called Mama.", "Would you want a twin group that does what you do?", [
    ["Yes, double the fun", "And twice the shoes in the hallway."],
    ["No, I'd compete", "I'd be practising at 3 am. I know myself."],
    ["They can do my chores", "Now that's using your head."],
  ], { quiz: ["EXO first debuted as two groups: EXO-K and...", "EXO-M", "EXO-X", "EXO-L"] }),
  f("exo", "growl", "Growl was EXO's big breakthrough, in 2013. And in 2018 they performed at the closing ceremony of the Winter Olympics.", "Opening ceremony or closing party?", [
    ["Opening", "Big drums, big flags, goosebumps. Yes."],
    ["Closing", "Everyone's relaxed and the medals are out. Best party."],
    ["Just the sports", "You're there for the curling. I respect the curling."],
  ], { quiz: ["Which song was EXO's breakthrough in 2013?", "Growl", "Gee", "Dynamite"] }),
  f("shinee", "name", "SHINee is \"shine\" with an extra \"ee\". It means someone who receives the light.", "Who's the bright person in your life?", [
    ["A friend", "Send them a message today. After this one."],
    ["Someone in my family", "That's really nice. Say hi to them from me."],
    ["My pet", "Obviously. The purest light there is."],
  ], { quiz: ["What does the name SHINee mean?", "One who receives the light", "Five shining stars", "Children of the sun"] }),
  f("shinee", "replay", "SHINee debuted in May 2008 with Replay. I use it to warm up before every dance practice.", "Do you have a warm-up song?", [
    ["Yes, a fast one", "Straight in. Your ankles must be made of steel."],
    ["Yes, a slow one", "Stretch first, shine later. Smart."],
    ["I don't warm up", "Every dance teacher I've had just felt a chill."],
  ], { quiz: ["What was SHINee's debut song?", "Replay", "Growl", "Crown"] }),
  f("txt", "meaning", "TOMORROW X TOGETHER is about five people who come together under one dream, to build a better tomorrow.", "What's one small thing for a better tomorrow?", [
    ["Sleep earlier", "Says a person who's texting me. But okay, deal."],
    ["Call a friend", "Good one. I owe two calls. Writing it down."],
    ["Clean my room", "Tomorrow. Always tomorrow. I see how the name works now."],
  ], { quiz: ["How many members does TOMORROW X TOGETHER have?", "Five", "Eight", "Thirteen"] }),
  f("txt", "crown", "TOMORROW X TOGETHER debuted in March 2019 with Crown, from The Dream Chapter: Star.", "Do you listen to albums in order?", [
    ["Always", "The track list is there for a reason. Thank you."],
    ["Shuffle", "You read the last page of books first, don't you."],
    ["Title track on repeat", "Forty plays a day keeps the doctor confused."],
  ], { quiz: ["Which song did TOMORROW X TOGETHER debut with?", "Crown", "Replay", "Growl"] }),
  f("ateez", "coachella", "In 2024 ATEEZ became the first K-pop boy group on the Coachella stage.", "Would you be in the front row or at the back?", [
    ["Front row", "Early queue, sore feet, best day ever. I'm with you."],
    ["Back, with space to dance", "Room for the full choreo. You're a genius."],
    ["Wherever the shade is", "Survival first. Also, sunscreen."],
  ], { quiz: ["Who was the first K-pop boy group on the Coachella stage?", "ATEEZ", "BTS", "SHINee"] }),
  f("ateez", "name", "ATEEZ is short for A TEEnager Z: everything about teenagers, from A to Z.", "Pick one letter that says something about you.", [
    ["A, for ambitious", "I believe it. You answered fast."],
    ["Z, for sleepy", "Zzz. The most honest letter."],
    ["Q, for questions", "Then ask me one! I love questions."],
  ], { quiz: ["How many members does ATEEZ have?", "Eight", "Five", "Eleven"] }),
  f("enhypen", "hyphen", "ENHYPEN is named after the hyphen, that little line that joins two words. It stands for connection, discovery and growth.", "A punctuation mark as a band name. What's yours?", [
    ["Exclamation mark", "Loud! Short songs, big jumps!"],
    ["Question mark", "Mysterious concept photos, back of the head only."],
    ["Three dots...", "That's just me typing. But okay, iconic."],
  ], { quiz: ["ENHYPEN is named after which punctuation mark?", "The hyphen", "The comma", "The full stop"] }),
  f("enhypen", "iland", "ENHYPEN came out of a 2020 show called I-Land and debuted that November.", "Would you go on a survival show?", [
    ["Yes!", "I'll make the banner. It will have glitter."],
    ["Only as a judge", "Arms folded, one eyebrow up. You've practised this."],
    ["Only if there's a buffet", "Then you're really there to win."],
  ], { quiz: ["Which show did ENHYPEN come out of?", "I-Land", "Sixteen", "The X Factor"] }),

  // ---- Bex ----
  f("taylor", "thirteen", "Taylor Swift has a number: 13. It keeps turning up in her career.", "Do you have a lucky number?", [
    ["Yes", "Keep it secret. That's how the luck stays in."],
    ["No, but I want one", "Take 27. It was just sitting there on a receipt."],
    ["I don't believe in luck", "Practical. You bring the umbrella, I'll bring the wishes."],
  ], { quiz: ["Which number is Taylor Swift known for?", "13", "7", "22"] }),
  f("taylor", "james", "Taylor Swift was named after another singer: James Taylor.", "If you were named after a musician, who?", [
    ["A rock legend", "You'd need a leather jacket from birth."],
    ["A pop star", "Baby's first word: the chorus."],
    ["I like my name", "Good. It suits you. I say that having never seen you."],
  ], { quiz: ["Taylor Swift was named after which singer?", "James Taylor", "Elizabeth Taylor", "Roger Taylor"] }),
  f("taylor", "eras", "The Eras Tour was the first concert tour ever to make one billion dollars.", "What do you spend on for a show?", [
    ["The best seat", "Close enough to see the shoes. Correct."],
    ["The merch", "A shirt you'll wear until it's a cloud. Yes."],
    ["The outfit", "I have glued sequins at 2 am. You get it."],
  ], { quiz: ["What was the first tour to make over a billion dollars?", "The Eras Tour", "24K Magic World Tour", "Love On Tour"] }),
  f("taylor", "aoty", "Taylor Swift was the first artist to win the Grammy for Album of the Year four times.", "When you hear a great album, what do you do?", [
    ["Play it for everyone", "In the car, with the volume of a small airport."],
    ["Keep it to myself", "A private treasure. I run a record shop, I see you people daily."],
    ["Buy it on vinyl", "I'll put one behind the counter for you."],
  ], { quiz: ["Who was the first to win Album of the Year four times?", "Taylor Swift", "Beyoncé", "Adele"] }),
  f("billie", "ocean", "Ocean Eyes was written by Billie Eilish's brother Finneas, for his own band. Then Billie sang it, they put it on SoundCloud in 2015, and that was that.", "Would you make music with someone in your family?", [
    ["Yes, we're a good team", "A family band! Who gets the solo?"],
    ["We'd fight over everything", "The fights would be the best track."],
    ["They can't sing", "Someone has to play the triangle."],
  ], { quiz: ["Who wrote Ocean Eyes?", "Billie Eilish's brother, Finneas", "Billie Eilish's father", "Olivia Rodrigo"] }),
  f("billie", "grammys", "In 2020 Billie Eilish became the youngest person to win all four main Grammys in one year.", "Four trophies, one night. Where do you put them?", [
    ["On a shelf", "With tiny spotlights. Obviously."],
    ["In the bathroom", "So guests find them \"by accident\". Evil. Perfect."],
    ["My mum gets them", "Oh, that's sweet. She'd dust them daily."],
  ], { quiz: ["Who was the youngest to win all four main Grammys in one year?", "Billie Eilish", "Olivia Rodrigo", "Dua Lipa"] }),
  f("billie", "choir", "Billie Eilish joined the Los Angeles Children's Chorus when she was eight.", "Were you ever in a choir?", [
    ["Yes!", "So you know the pain of standing very still in bad shoes."],
    ["I mouthed the words", "Every choir has you. Every choir needs you."],
    ["Only in the car", "The best acoustics in the world."],
  ], { quiz: ["What did Billie Eilish join when she was eight?", "A children's choir", "A circus school", "A chess club"] }),
  f("ariana", "broadway", "Before the pop career, Ariana Grande was in a Broadway musical called 13.", "Are you a musicals person?", [
    ["Big time", "You burst into song in supermarkets. I just know it."],
    ["Only the famous ones", "That still counts. Nobody checks the ticket."],
    ["Why are they singing?", "Because talking wasn't enough! But okay, noted."],
  ], { quiz: ["What was the name of Ariana Grande's Broadway musical?", "13", "Grease", "Cats"] }),
  f("ariana", "cat", "Ariana Grande played Cat Valentine in the TV series Victorious.", "What do you watch when you're home sick?", [
    ["Old favourites", "Comfort telly and soup. The ancient medicine."],
    ["Something new", "Bold. I'd fall asleep and miss the plot."],
    ["Music videos", "A person of culture."],
  ], { quiz: ["Which character did Ariana Grande play in Victorious?", "Cat Valentine", "Maya Hart", "Nini"] }),
  f("ariana", "glinda", "Ariana Grande plays Glinda in the Wicked films, from 2024 and 2025.", "Pink or green?", [
    ["Pink", "With a bubble as public transport. I'm in."],
    ["Green", "Misunderstood and with better songs. Good taste."],
    ["Both", "The diplomatic answer. You'd survive Oz."],
  ], { quiz: ["Who does Ariana Grande play in Wicked?", "Glinda", "Elphaba", "Dorothy"] }),
  f("gaga", "name", "Lady Gaga's stage name comes from a Queen song: Radio Ga Ga.", "Which song would you take your stage name from?", [
    ["A rock song", "Loud entrance. Smoke machine. I can see it."],
    ["A sad song", "Dramatic! You walk on slowly and nobody breathes."],
    ["A kids' song", "Baby Shark is taken, I'm afraid."],
  ], { quiz: ["Lady Gaga's name comes from a song by which band?", "Queen", "Coldplay", "ABBA"] }),
  f("gaga", "piano", "Lady Gaga started playing the piano when she was four.", "Do you play an instrument?", [
    ["Yes", "Now I need to know which one. Is it the cowbell?"],
    ["I used to", "It's still in your hands somewhere."],
    ["Only air guitar", "World class. No tuning required."],
  ], { quiz: ["Which instrument did Lady Gaga start at age four?", "Piano", "Violin", "Drums"] }),
  f("gaga", "monsters", "Lady Gaga calls her fans Little Monsters. And she won an Oscar for the song Shallow.", "What kind of monster would you be?", [
    ["A friendly one", "Fluffy. Terrible at scaring people."],
    ["A cookie one", "Say no more. My kitchen isn't safe."],
    ["One under the bed", "Lives rent free. Smart."],
  ], { quiz: ["What does Lady Gaga call her fans?", "Little Monsters", "Carats", "Blinks"] }),
  f("olivia", "license", "Olivia Rodrigo's Drivers License went straight in at number one in the US.", "Car songs: do you sing or do you listen?", [
    ["I sing", "Windows down, dignity gone. Correct."],
    ["I listen", "Looking out of the window like you're in the video."],
    ["I'm the DJ", "Then you have the hardest job in the car."],
  ], { quiz: ["Which Olivia Rodrigo song debuted at number one in the US?", "Drivers License", "Ocean Eyes", "Espresso"] }),
  f("olivia", "nini", "Olivia Rodrigo starred in a show with a gloriously long name: High School Musical: The Musical: The Series.", "Do you like it when shows are about shows?", [
    ["Yes, it's fun", "A musical about a musical. It's a very sparkly onion."],
    ["Too confusing", "The title alone needs a map."],
    ["I'm here for the songs", "Always the right reason."],
  ]),
  f("olivia", "sour", "Olivia Rodrigo's first album is called Sour. It came out in May 2021, and she won the Grammy for Best New Artist.", "Sweet or sour?", [
    ["Sweet", "Ice cream over lemons. I hear you."],
    ["Sour", "Straight-faced lemon eater. A little scary."],
    ["Salty", "Honestly? Same. It's a personality."],
  ], { quiz: ["What is Olivia Rodrigo's first album called?", "Sour", "Rosie", "19"] }),
  f("dua", "name", "Dua means \"love\" in Albanian. It was her grandmother's idea.", "What did your family nearly call you?", [
    ["Something much worse", "Close one. We should send them a thank you card."],
    ["No idea", "Ask them! There's always a story."],
    ["Something cooler", "Use it as your stage name. Problem solved."],
  ], { quiz: ["What does Dua mean in Albanian?", "Love", "Moon", "Song"] }),
  f("dua", "kiss", "Dua Lipa made a song with BLACKPINK: Kiss and Make Up. Nari sends it to me about once a week.", "Who should team up next?", [
    ["K-pop with rock", "Guitars and a dance break. Take my money."],
    ["Two of my favourites", "The dream. My heart would need a chair."],
    ["Everyone, one huge song", "Forty singers, three lines each. Chaos. Yes."],
  ], { quiz: ["Dua Lipa made Kiss and Make Up with which group?", "BLACKPINK", "TWICE", "aespa"] }),
  f("dua", "books", "Dua Lipa runs a book club, as part of Service95.", "What do you read?", [
    ["Novels", "Then you and a rainy Sunday are best friends."],
    ["Comics", "Pictures AND words. Efficient."],
    ["Song lyrics", "That's poetry with a beat. It counts."],
  ], { quiz: ["What does Dua Lipa run as part of Service95?", "A book club", "A bakery", "A racing team"] }),
  f("sabrina", "maya", "Sabrina Carpenter played Maya Hart in Girl Meets World.", "Would you rather be the lead or the funny best friend?", [
    ["The lead", "Main character walk. I can hear the soundtrack."],
    ["The best friend", "All the best lines and none of the crying. Smart."],
    ["The one with the cool room", "The set designer's favourite."],
  ], { quiz: ["In which series did Sabrina Carpenter play Maya Hart?", "Girl Meets World", "Victorious", "Snowdrop"] }),
  f("sabrina", "contest", "As a kid, Sabrina Carpenter put singing videos on YouTube, and entered a contest called The Next Miley Cyrus Project.", "Is there an old video of you somewhere?", [
    ["Yes, and it's hidden", "The internet never forgets, but I won't look."],
    ["Yes, and it's great", "Link it in our hearts."],
    ["No, thankfully", "You escaped. Live your life."],
  ]),
  f("sabrina", "espresso", "Sabrina Carpenter's Espresso came out in April 2024 and went to number one on the Billboard Global 200.", "Coffee, tea or neither?", [
    ["Coffee", "Nari would like a word. She makes hearts in the foam."],
    ["Tea", "Calm. Warm. Judging everyone quietly."],
    ["Neither", "Running on pure talent, then."],
  ], { quiz: ["Which Sabrina Carpenter song shares its name with a coffee?", "Espresso", "Latte", "Mocha"] }),
  f("beyonce", "most", "No one has more Grammys than Beyoncé. In 2025 she won Album of the Year too.", "If there was a Grammy for something you do daily, what?", [
    ["Best snack", "And the winner is... toast at midnight."],
    ["Best excuse", "\"I'm five minutes away.\" A classic hit."],
    ["Best singing in the shower", "Great echo. Emotional performance."],
  ], { quiz: ["Who has won the most Grammys?", "Beyoncé", "Taylor Swift", "Adele"] }),
  f("beyonce", "destiny", "Beyoncé first got famous as the lead singer of Destiny's Child.", "Group era or solo era?", [
    ["Group", "Harmonies and matching outfits. Unbeatable."],
    ["Solo", "One name, one spotlight, one wind machine."],
    ["The reunion era", "I'd cry before the lights even went down."],
  ], { quiz: ["Which group made Beyoncé famous?", "Destiny's Child", "Girls' Generation", "Little Mix"] }),

  // ---- Omar ----
  f("psy", "billion", "On December 21, 2012, Gangnam Style became the first YouTube video to reach a billion views.", "How many of those were you?", [
    ["At least ten", "Thank you for your contribution to history."],
    ["A hundred", "You and one very tired speaker."],
    ["Zero. Is that bad?", "It's rare! You're a statistical wonder."],
  ], { quiz: ["What was the first YouTube video to reach a billion views?", "Gangnam Style", "Gee", "Ocean Eyes"], wiki: "Gangnam_Style" }),
  f("psy", "counter", "Gangnam Style was so popular that YouTube had to upgrade its view counter so that it could count higher.", "I love this one. Are you a numbers person?", [
    ["Yes, I love stats", "I knew it. We're going to be friends."],
    ["Only for scores", "Scores are just stats with feelings."],
    ["Numbers scare me", "I'll do the counting. You do the dancing."],
  ], { quiz: ["What did YouTube have to upgrade because of Gangnam Style?", "The view counter", "The play button", "The logo"], wiki: "Gangnam_Style" }),
  f("psy", "horse", "Gangnam is a part of Seoul, and the song is about the lifestyle there. The horse dance came with it.", "Can you do the horse dance?", [
    ["Yes, perfectly", "I believe you, and I'd like video evidence."],
    ["I try", "Trying is ninety per cent of the horse dance."],
    ["Never in public", "But in private... I see."],
  ], { quiz: ["Gangnam is part of which city?", "Seoul", "Busan", "Tokyo"], wiki: "Gangnam_Style" }),
  f("boa", "queen", "BoA is often called the Queen of K-pop. She was 13 when her first album came out, in August 2000.", "Guess what I was doing at 13?", [
    ["Counting things", "Ceiling tiles. How did you know?"],
    ["Making charts", "My top ten of sandwiches. Laminated."],
    ["Dancing", "You're very kind and very wrong."],
  ], { quiz: ["Who is often called the Queen of K-pop?", "BoA", "IU", "Rosé"] }),
  f("boa", "brother", "BoA went along to an audition with her older brother, and she was the one who got discovered.", "Have you ever been the lucky extra person?", [
    ["Yes, once", "The best stories start with \"I was just there for company\"."],
    ["I'm the brother", "Oh no. A tragic hero. We salute you."],
    ["Not yet", "Then keep going along to things!"],
  ], { quiz: ["Who did BoA go with when she was discovered?", "Her older brother", "Her dance teacher", "Her neighbour"] }),
  f("boa", "oricon", "In 2002 BoA's Listen to My Heart was the first album by a Korean artist to debut at number one in Japan, on the Oricon chart.", "Being first at something: how does that feel?", [
    ["Great", "Write the date down. Firsts deserve a date."],
    ["Scary", "Firsts always are. The second person has it easy."],
    ["I'm happy being third", "A medal, and no pressure. Clever."],
  ], { quiz: ["Whose album was the first by a Korean artist to debut at number one on Japan's Oricon chart?", "BoA's", "PSY's", "IU's"] }),
  f("coldplay", "wristbands", "Those glowing wristbands at concerts? Coldplay were the first artists to use them in their shows.", "Lights in the crowd: magic or distracting?", [
    ["Magic", "Fifty thousand little lights. I get goosebumps, and I'm a stats person."],
    ["Distracting", "Fair. Eyes on the stage."],
    ["I want to keep the wristband", "It lives in a drawer forever. Mine does."],
  ], { quiz: ["Who first used LED wristbands in their live shows?", "Coldplay", "BTS", "Lady Gaga"] }),
  f("coldplay", "universe", "Coldplay and BTS made My Universe together, and it went straight to number one in the US.", "Two fandoms in one song. Good idea?", [
    ["The best idea", "Double the fans, double the numbers. Beautiful."],
    ["If the song is good", "The only rule that matters."],
    ["Fandoms are scary", "They're just people with very organised spreadsheets. Like me."],
  ], { quiz: ["Which band made My Universe with BTS?", "Coldplay", "Maroon 5", "Queen"] }),
  f("coldplay", "starfish", "Coldplay's Chris Martin and Jonny Buckland met in their first week at university in London. The band was once called Starfish.", "How did you meet your best friend?", [
    ["At school", "Same table, same bad jokes, and now it's forever."],
    ["Online", "A modern classic. It counts just as much."],
    ["Still looking", "They're out there. Meanwhile, you've got four fans in this app."],
  ], { quiz: ["What was Coldplay once called?", "Starfish", "Jellyfish", "Goldfish"] }),
  f("bruno", "nickname", "Bruno Mars was born Peter Gene Hernandez. His dad nicknamed him Bruno when he was two, after a wrestler, Bruno Sammartino.", "Do you have a nickname from when you were little?", [
    ["Yes, and it's awful", "Those are the ones that stick. I'm sorry."],
    ["Yes, a cute one", "Keep it. Cute ones are rare."],
    ["No", "Then I'll note it down as an open position."],
  ], { quiz: ["Bruno Mars got the name Bruno from a...", "Wrestler", "Dog", "Chef"] }),
  f("bruno", "elvis", "As a little kid in Hawaii, Bruno Mars performed on stage as Elvis.", "Who would you dress up as?", [
    ["A pop star", "Glitter budget: unlimited."],
    ["A superhero", "Cape logistics are tricky, but go for it."],
    ["A sandwich", "Warm, comfortable, funny. Ten out of ten."],
  ], { quiz: ["Who did Bruno Mars impersonate on stage as a child?", "Elvis", "Freddie Mercury", "David Bowie"] }),
  f("ed", "maths", "Ed Sheeran named albums after maths signs: Plus, Multiply and Divide.", "Finally, music I can calculate. Did you like maths at school?", [
    ["Yes", "A friend! Let's divide a pizza."],
    ["No", "You liked the album, though. That's maths."],
    ["I liked the breaks", "Subtraction of lessons. Also maths."],
  ], { quiz: ["Which of these is an Ed Sheeran album?", "Divide", "Fraction", "Square Root"] }),
  f("ed", "loop", "Ed Sheeran plays huge shows with a guitar and a loop pedal, building the song layer by layer.", "Would you be brave enough to be on stage alone?", [
    ["Yes", "Just you and the lights. I'd count the crowd for you."],
    ["Only with a band", "Teamwork. And someone to blame for wrong notes."],
    ["Only with a loop pedal", "Ha! Then you're never alone."],
  ], { quiz: ["Which gadget does Ed Sheeran use to build songs live?", "A loop pedal", "A drum robot", "A talk box"] }),
  f("ed", "thrones", "Ed Sheeran popped up in an episode of Game of Thrones in 2017.", "Which show would you sneak into for one scene?", [
    ["A fantasy one", "Third villager from the left. A star is born."],
    ["A K-drama", "You drop an umbrella and change the whole plot."],
    ["A cooking show", "Just for the tasting. I'd do the same."],
  ], { quiz: ["In which series did Ed Sheeran make a cameo in 2017?", "Game of Thrones", "Victorious", "Hotel del Luna"] }),
  f("harry", "bakery", "Before he was famous, Harry Styles worked at a bakery in Holmes Chapel.", "What was your first job?", [
    ["Food or a shop", "Then you know the lunch rush. You can survive anything."],
    ["I haven't had one yet", "Aim for the bakery. The smell alone is a bonus."],
    ["Something strange", "Those make the best stories."],
  ], { quiz: ["Where did Harry Styles work before he was famous?", "In a bakery", "In a zoo", "In a cinema"] }),
  f("harry", "asitwas", "Harry Styles's As It Was was number one in the US for 15 weeks.", "15 weeks! What's the longest you've been stuck on one song?", [
    ["A whole summer", "And now it smells like sunscreen when you play it."],
    ["One day", "A quick, intense friendship."],
    ["I'm stuck right now", "Let it play. It'll let you go when it's ready."],
  ], { quiz: ["Which Harry Styles song was number one in the US for 15 weeks?", "As It Was", "Drivers License", "Shallow"] }),
  f("harry", "solo", "Harry Styles auditioned for The X Factor alone, in 2010. He left it in a group.", "Do you work better alone or in a team?", [
    ["Alone", "Headphones on, door closed. I understand."],
    ["In a team", "More ideas, more biscuits."],
    ["Alone, near people", "The café method! That's a real thing."],
  ], { quiz: ["Which show did Harry Styles audition for in 2010?", "The X Factor", "Sixteen", "American Idol"] }),
  f("adele", "nineteen", "Adele called her first album 19, because that was her age when she wrote many of the songs.", "If this year of your life was an album, what's it called?", [
    ["Something hopeful", "Track one is birdsong. I like it."],
    ["Something tired", "Deluxe edition: Still Tired."],
    ["Just the number", "Clean. Easy to file. I approve."],
  ], { quiz: ["What is Adele's first album called?", "19", "Sour", "Rosie"] }),
  f("adele", "skyfall", "Adele won an Oscar for Skyfall. And before all that, a friend put her demo on Myspace.", "Do you have a friend who pushes you like that?", [
    ["Yes", "Tell them thank you. They're the reason for half of all music."],
    ["I'm that friend", "The world needs you. Keep pressing upload."],
    ["I push myself", "That's a skill too. Be nice to yourself as well."],
  ], { quiz: ["For which song did Adele win an Oscar?", "Skyfall", "Shallow", "Dynamite"] }),
];

export const factById = new Map(FACTS.map((x) => [x.id, x]));
export const factsOf = (star: string) => FACTS.filter((x) => x.star === star);
export const factsForFan = (fan: FanId) => FACTS.filter((x) => starById.get(x.star)?.fan === fan);
export const factWiki = (x: Fact) => x.wiki ?? starById.get(x.star)!.wiki;
