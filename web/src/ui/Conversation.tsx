import { useGameSounds } from "@freegamestore/games";
import { type FormEvent, useEffect, useRef, useState } from "react";
import { starById } from "../content/stars";
import { MAX_SCORE, NICK_MAX, scoreOf, titleOf } from "../game/engine";
import type { Chat, Msg } from "../game/types";
import { Avatar } from "./Avatar";
import { GuessPicker } from "./GuessPicker";
import { creditLine, StarPhoto } from "./StarPhoto";

interface Props {
  chat: Chat;
  onRead: (read: number) => void;
  onChoose: (index: number) => void;
  onNick: (nick: string) => void;
  onGuess: (star: string) => void;
  onGiveUp: () => void;
  onBack: () => void;
}

/** How long the idol "types" a message. */
export const typingTime = (msg: Msg) => (msg.from === "note" ? 350 : msg.photo ? 800 : Math.min(1900, 500 + (msg.text?.length ?? 0) * 14));

export function Conversation({ chat, onRead, onChoose, onNick, onGuess, onGiveUp, onBack }: Props) {
  const [guessing, setGuessing] = useState(false);
  const sounds = useGameSounds();
  const scroller = useRef<HTMLDivElement>(null);
  const next = chat.log[chat.read];
  const typing = !!next;

  function arrive() {
    if (!next) return;
    if (next.from === "note" && chat.status === "won") sounds.playLevelUp();
    else sounds.playDrop();
    onRead(chat.read + 1);
  }
  const arriveRef = useRef(arrive);
  arriveRef.current = arrive;

  const nextId = next?.id;
  const wait = next ? typingTime(next) : 0;
  useEffect(() => {
    if (nextId === undefined) return;
    const timer = setTimeout(() => arriveRef.current(), wait);
    return () => clearTimeout(timer);
  }, [nextId, wait]);

  useEffect(() => {
    const box = scroller.current;
    if (box) box.scrollTop = box.scrollHeight;
  }, [chat.read, typing, guessing]);

  /** A photo takes its real height once it has loaded, so keep the newest message in view. */
  function photoLoaded() {
    const box = scroller.current;
    if (box && box.scrollHeight - box.scrollTop - box.clientHeight < 320) box.scrollTop = box.scrollHeight;
  }

  const seen = chat.log.slice(0, chat.read);
  // The name stays hidden until the reveal has arrived in the chat, not just been sent.
  const revealed = chat.status !== "open" && !typing;
  const title = revealed ? titleOf(chat) : `Mystery idol ${chat.n}`;
  const score = chat.status === "gaveup" ? 0 : scoreOf(chat);

  return (
    <section aria-label={`Chat with ${title}`} className="flex min-h-0 min-w-0 flex-1 flex-col">
      <header className="flex shrink-0 items-center gap-2 border-b border-line bg-paper px-2 py-1.5">
        <button type="button" onClick={onBack} aria-label="Back to chats" className="flex size-11 shrink-0 items-center justify-center rounded-full outline-none focus-visible:ring-2 focus-visible:ring-accent wide:hidden">
          <svg viewBox="0 0 24 24" className="size-6 fill-none stroke-current stroke-2" aria-hidden="true">
            <path d="M15 5l-7 7 7 7" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>
        <Avatar n={chat.n} star={revealed ? chat.star : undefined} className="size-10" />
        <div className="min-w-0 flex-1">
          <h2 className="truncate leading-tight font-bold">{title}</h2>
          <p className="truncate text-xs text-muted">{typing ? "typing..." : "Guessing game, not the real star"}</p>
        </div>
        <p role="img" aria-label={`${score} of ${MAX_SCORE} stars`} className="shrink-0 pr-2 text-sm text-accent">
          {"★".repeat(score)}
          <span className="text-muted">{"☆".repeat(MAX_SCORE - score)}</span>
        </p>
      </header>

      <div className="flex min-h-0 flex-1 flex-col side:flex-row">
        {/* A tap anywhere on the chat brings the next message at once. */}
        <div ref={scroller} role="log" aria-label="Messages" tabIndex={0} onClick={arrive} className="flex min-h-0 min-w-0 flex-1 flex-col gap-1.5 overflow-y-auto bg-panel px-3 py-3 outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-inset">
          <p className="mx-auto mb-2 max-w-xs rounded-xl bg-paper px-3 py-2 text-center text-xs text-muted">
            This is a guessing game. The clues are true facts, written in advance as if the star was texting. No star is chatting here or has anything to do with the game.
          </p>
          {seen.map((msg, i) => (
            <Bubble key={msg.id} msg={msg} tail={seen[i + 1]?.from !== msg.from} onPhoto={photoLoaded} />
          ))}
          {typing && (
            <div className="flex w-fit gap-1 rounded-2xl rounded-bl-sm bg-paper px-4 py-3.5" aria-label="The mystery idol is typing">
              {["", "[animation-delay:150ms]", "[animation-delay:300ms]"].map((delay) => (
                <span key={delay} className={`size-2 animate-bounce rounded-full bg-muted motion-reduce:animate-none ${delay}`} />
              ))}
            </div>
          )}
        </div>

        <div className="shrink-0 border-t border-line bg-paper px-3 pt-2 pb-[max(0.5rem,env(safe-area-inset-bottom))] side:w-72 side:overflow-y-auto side:border-t-0 side:border-l">
          {typing ? (
            <button type="button" onClick={arrive} className="flex min-h-11 w-full items-center justify-center text-sm text-muted outline-none focus-visible:ring-2 focus-visible:ring-accent">
              Tap to skip ahead
            </button>
          ) : chat.now.input === "nick" ? (
            <NickForm onNick={onNick} />
          ) : guessing ? (
            <GuessPicker
              wrong={chat.wrong}
              onClose={() => setGuessing(false)}
              onGuess={(star) => {
                setGuessing(false);
                if (star === chat.star) sounds.playScore();
                else sounds.playError();
                onGuess(star);
              }}
              onGiveUp={() => {
                setGuessing(false);
                onGiveUp();
              }}
            />
          ) : (
            <ul className="flex flex-col gap-1.5">
              {chat.now.choices?.map((choice, i) => (
                <li key={choice.say}>
                  <button
                    type="button"
                    onClick={() => {
                      sounds.playMove();
                      if (choice.act.do === "guess") setGuessing(true);
                      else onChoose(i);
                    }}
                    className="min-h-11 w-full rounded-2xl border-2 border-bubble bg-paper px-4 py-1.5 text-left font-semibold outline-none hover:bg-panel focus-visible:ring-2 focus-visible:ring-accent active:bg-panel"
                  >
                    {choice.say}
                  </button>
                </li>
              ))}
              {chat.status === "open" && chat.started && !chat.now.choices?.some((x) => x.act.do === "guess") && (
                <li>
                  <button type="button" onClick={() => setGuessing(true)} className="min-h-11 w-full rounded-2xl bg-bubble px-4 py-1.5 text-center font-bold text-white outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-paper">
                    Guess who it is
                  </button>
                </li>
              )}
            </ul>
          )}
        </div>
      </div>
    </section>
  );
}

function Bubble({ msg, tail, onPhoto }: { msg: Msg; tail: boolean; onPhoto: () => void }) {
  if (msg.from === "note") return <p className="mx-auto my-1 max-w-xs rounded-2xl bg-paper px-3 py-1 text-center text-xs font-bold text-accent">{msg.text}</p>;
  const star = msg.photo ? starById.get(msg.photo) : undefined;
  if (star) {
    return (
      <figure className="w-72 max-w-[82%] shrink-0 self-start overflow-hidden rounded-2xl rounded-bl-sm bg-paper">
        <StarPhoto star={star} whole onLoad={onPhoto} className="w-full" />
        <figcaption className="px-3 py-1.5">
          <span className="block text-sm font-bold">{star.name}</span>
          {star.photo && <span className="block text-[11px] leading-tight text-muted">{creditLine(star)}</span>}
        </figcaption>
      </figure>
    );
  }
  const mine = msg.from === "me";
  return (
    <div className={`max-w-[82%] ${mine ? "self-end" : "self-start"}`}>
      <p className={`rounded-2xl px-3.5 py-2 leading-snug break-words ${mine ? `bg-bubble text-white ${tail ? "rounded-br-sm" : ""}` : `bg-paper ${tail ? "rounded-bl-sm" : ""}`}`}>
        {msg.clue && <span className="mb-0.5 block text-xs font-bold text-accent">Clue {msg.clue}</span>}
        {msg.text}
      </p>
    </div>
  );
}

function NickForm({ onNick }: { onNick: (nick: string) => void }) {
  const [nick, setNick] = useState("");
  function send(e: FormEvent) {
    e.preventDefault();
    if (nick.trim()) onNick(nick);
  }
  return (
    <form onSubmit={send} className="flex flex-col gap-2">
      <div className="flex gap-2">
        <input
          value={nick}
          onChange={(e) => setNick(e.target.value)}
          maxLength={NICK_MAX}
          autoComplete="off"
          aria-label="Your nickname"
          placeholder="A nickname, not your real name"
          className="min-h-11 min-w-0 flex-1 rounded-full border border-line bg-panel px-4 text-base outline-none select-text focus-visible:ring-2 focus-visible:ring-accent"
        />
        <button type="submit" disabled={!nick.trim()} className="min-h-11 rounded-full bg-bubble px-5 font-bold text-white outline-none focus-visible:ring-2 focus-visible:ring-accent disabled:opacity-50">
          Send
        </button>
      </div>
      <button type="button" onClick={() => onNick("")} className="min-h-11 text-sm font-semibold text-muted outline-none focus-visible:ring-2 focus-visible:ring-accent">
        Skip this
      </button>
    </form>
  );
}
