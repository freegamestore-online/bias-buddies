import { GameConfirm, GameShell, GameTopbar } from "@freegamestore/games";
import { useEffect, useState } from "react";
import type { FanId } from "./content/stars";
import { choose, markRead, newSave, sayNick, sayStar, TOTAL_FACTS } from "./game/engine";
import { loadSave, storeSave } from "./game/save";
import { Conversation } from "./ui/Conversation";
import { Inbox } from "./ui/Inbox";
import { Scrapbook } from "./ui/Scrapbook";

type Tab = "chats" | "scrapbook";

export default function App() {
  const [save, setSave] = useState(loadSave);
  const [open, setOpen] = useState<FanId | null>(null);
  const [tab, setTab] = useState<Tab>("chats");
  const [asking, setAsking] = useState(false);
  useEffect(() => storeSave(save), [save]);

  return (
    <GameShell
      topbar={
        <GameTopbar
          title="Bias Buddies"
          stats={[{ label: "Facts", value: `${save.facts.length}/${TOTAL_FACTS}`, accent: true }]}
          onRestart={() => setAsking(true)}
          rules={
            <div className="space-y-3">
              <p>Your bias is your favourite star. Open a chat, talk to a fan, and tap a reply to answer.</p>
              <p>Nari loves girl groups and IU, Theo loves boy groups, Bex loves Western pop, and Omar loves records and world hits.</p>
              <p>What you say changes where the chat goes. The fans remember your answers and tell each other about you.</p>
              <p>Each real fact they tell you goes into your scrapbook, with its source. There are {TOTAL_FACTS} to find.</p>
              <p>Every reply earns hearts. More hearts make you closer friends, and closer friends have more stories.</p>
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
              <p>Nari, Theo, Bex and Omar are invented. Their messages were written in advance, and no star writes or speaks here. The facts were checked on Wikipedia in December 2026.</p>
              <p>Photos come from Wikimedia Commons. The credits are at the end of the scrapbook. Your chats stay on this device.</p>
            </div>
          }
        />
      }
    >
      <div className="absolute inset-0 flex">
        <div className={`min-h-0 w-full flex-col bg-paper wide:flex wide:w-80 wide:shrink-0 wide:border-r wide:border-line ${open ? "hidden" : "flex"}`}>
          <div role="tablist" aria-label="Sections" className="flex shrink-0 border-b border-line">
            {(["chats", "scrapbook"] as const).map((name) => (
              <button
                key={name}
                type="button"
                role="tab"
                aria-selected={tab === name}
                onClick={() => setTab(name)}
                className={`min-h-12 flex-1 border-b-2 font-bold capitalize outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-inset ${tab === name ? "border-bubble text-ink" : "border-transparent text-muted"}`}
              >
                {name}
              </button>
            ))}
          </div>
          {tab === "chats" ? <Inbox save={save} open={open} onOpen={setOpen} /> : <Scrapbook facts={save.facts} />}
        </div>
        {open ? (
          <Conversation
            key={open}
            id={open}
            chat={save.chats[open]}
            onRead={(read) => setSave((s) => markRead(s, open, read))}
            onChoose={(i) => setSave((s) => choose(s, open, i))}
            onNick={(nick) => setSave((s) => sayNick(s, open, nick))}
            onStar={(star) => setSave((s) => sayStar(s, open, star))}
            onBack={() => setOpen(null)}
          />
        ) : (
          <div className="hidden flex-1 items-center justify-center bg-panel p-8 text-center text-muted wide:flex">
            <p>Pick a chat to start talking.</p>
          </div>
        )}
      </div>
      <GameConfirm
        open={asking}
        title="Start over?"
        message="This deletes your chats, hearts and scrapbook on this device."
        confirmLabel="Start over"
        cancelLabel="Keep them"
        variant="danger"
        onConfirm={() => {
          setSave(newSave());
          setOpen(null);
          setTab("chats");
          setAsking(false);
        }}
        onCancel={() => setAsking(false)}
      />
    </GameShell>
  );
}
