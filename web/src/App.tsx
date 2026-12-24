import { GameConfirm, GameShell, GameTopbar } from "@freegamestore/games";
import { useEffect, useState } from "react";
import { choose, giveUp, guess, markRead, newSave, SLOTS, sayNick, TOTAL_STARS } from "./game/engine";
import { loadSave, storeSave } from "./game/save";
import type { Slot } from "./game/types";
import { Avatar } from "./ui/Avatar";
import { Conversation } from "./ui/Conversation";
import { Doodles } from "./ui/Doodles";
import { Inbox } from "./ui/Inbox";
import { Scrapbook } from "./ui/Scrapbook";
import { type Tab, TabBar } from "./ui/TabBar";

export default function App() {
  const [save, setSave] = useState(loadSave);
  const [open, setOpen] = useState<Slot | null>(null);
  const [tab, setTab] = useState<Tab>("chats");
  /** The star whose scrapbook page is open. */
  const [page, setPage] = useState<string | null>(null);
  const [asking, setAsking] = useState(false);
  useEffect(() => storeSave(save), [save]);
  const unread = SLOTS.filter((slot) => save.chats[slot].log.length > save.chats[slot].read).length;

  return (
    <GameShell
      topbar={
        <GameTopbar
          title="Bias Buddies"
          stats={[{ label: "Found", value: `${Object.keys(save.found).length}/${TOTAL_STARS}`, accent: true }]}
          onRestart={() => setAsking(true)}
          rules={
            <div className="space-y-3">
              <p>Four mystery idols are in your inbox. Each one is a real K-pop or pop star, but the chat never says who.</p>
              <p>Ask questions, collect clues and answer back. Then tap Guess who it is. You can guess as often as you like.</p>
              <p>Each chat starts with five stars. A wrong guess costs one, but it also gets you a hint. The first four clues and answers are free, and after that every two cost a star.</p>
              <p>Every star you guess right goes into your scrapbook. There are {TOTAL_STARS} to find.</p>
            </div>
          }
          about={
            <div className="space-y-3">
              <p>
                An unofficial fan game, free on{" "}
                <a className="text-accent underline" href="https://freegamestore.online">
                  FreeGameStore
                </a>
                . It is not connected to any artist or label.
              </p>
              <p>
                This is a guessing game. The clues are true facts, written in advance as if the star was texting. They are not quotes, and no star writes or speaks here. The facts were checked on Wikipedia in December 2026.
              </p>
              <p>Photos come from Wikimedia Commons. The credits are at the end of the scrapbook. Your chats stay on this device.</p>
            </div>
          }
        />
      }
    >
      <div className="absolute inset-0 flex">
        <div className={`min-h-0 w-full flex-col bg-paper wide:flex wide:w-80 wide:shrink-0 lg:wide:w-96 wide:border-r wide:border-line ${open ? "hidden" : "flex"}`}>
          {tab === "chats" ? (
            <Inbox
              save={save}
              open={open}
              onOpen={setOpen}
              onStar={(id) => {
                setPage(id);
                setTab("scrapbook");
              }}
            />
          ) : (
            <Scrapbook found={save.found} page={page} onPage={setPage} />
          )}
          <TabBar
            tab={tab}
            unread={unread}
            onTab={(next) => {
              setPage(null);
              setTab(next);
            }}
          />
        </div>
        {open ? (
          <Conversation
            key={`${open}${save.chats[open].n}`}
            chat={save.chats[open]}
            onRead={(read) => setSave((s) => markRead(s, open, read))}
            onChoose={(i) => setSave((s) => choose(s, open, i))}
            onNick={(nick) => setSave((s) => sayNick(s, open, nick))}
            onGuess={(star) => setSave((s) => guess(s, open, star))}
            onGiveUp={() => setSave((s) => giveUp(s, open))}
            onBack={() => setOpen(null)}
          />
        ) : (
          <div className="relative hidden flex-1 flex-col items-center justify-center gap-4 bg-chat p-8 text-center wide:flex">
            <Doodles />
            <Avatar n={0} className="relative size-24" />
            <p className="relative rounded-full bg-theirs px-4 py-2 font-semibold shadow-xs">Pick a chat. Who could it be?</p>
          </div>
        )}
      </div>
      <GameConfirm
        open={asking}
        title="Start over?"
        message="This deletes your chats and scrapbook on this device."
        confirmLabel="Start over"
        cancelLabel="Keep them"
        variant="danger"
        onConfirm={() => {
          setSave(newSave());
          setOpen(null);
          setTab("chats");
          setPage(null);
          setAsking(false);
        }}
        onCancel={() => setAsking(false)}
      />
    </GameShell>
  );
}
