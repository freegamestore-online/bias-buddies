import { useGameSounds } from "@freegamestore/games";
import { type FormEvent, useEffect, useRef, useState } from "react";
import { fanById } from "../content/fans";
import { type FanId, starById, starsOf } from "../content/stars";
import { LEVELS, levelOf, NICK_MAX } from "../game/engine";
import type { ChatState, Msg } from "../game/types";
import { Avatar } from "./Avatar";
import { creditLine, StarPhoto } from "./StarPhoto";

interface Props {
  id: FanId;
  chat: ChatState;
  onRead: (read: number) => void;
  onChoose: (index: number) => void;
  onNick: (nick: string) => void;
  onStar: (star: string) => void;
  onBack: () => void;
}

/** How long the fan "types" a message. */
export const typingTime = (msg: Msg) => (msg.from === "note" ? 350 : msg.photo ? 800 : Math.min(1900, 500 + (msg.text?.length ?? 0) * 14));

export function Conversation({ id, chat, onRead, onChoose, onNick, onStar, onBack }: Props) {
  const fan = fanById.get(id)!;
  const sounds = useGameSounds();
  const scroller = useRef<HTMLDivElement>(null);
  const next = chat.log[chat.read];
  const typing = !!next;

  function arrive() {
    if (!next) return;
    if (next.from === "note") sounds.playLevelUp();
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
  }, [chat.read, typing, id]);

  /** A photo takes its real height once it has loaded, so keep the newest message in view. */
  function photoLoaded() {
    const box = scroller.current;
    if (box && box.scrollHeight - box.scrollTop - box.clientHeight < 320) box.scrollTop = box.scrollHeight;
  }

  const seen = chat.log.slice(0, chat.read);
  const level = levelOf(chat.hearts);
  const goal = LEVELS[level + 1];

  return (
    <section aria-label={`Chat with ${fan.name}`} className="flex min-h-0 min-w-0 flex-1 flex-col">
      <header className="flex shrink-0 items-center gap-2 border-b border-line bg-paper px-2 py-1.5">
        <button type="button" onClick={onBack} aria-label="Back to chats" className="flex size-11 shrink-0 items-center justify-center rounded-full outline-none focus-visible:ring-2 focus-visible:ring-accent wide:hidden">
          <svg viewBox="0 0 24 24" className="size-6 fill-none stroke-current stroke-2" aria-hidden="true">
            <path d="M15 5l-7 7 7 7" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>
        <Avatar id={id} className="size-10" />
        <div className="min-w-0 flex-1">
          <h2 className="truncate leading-tight font-bold">{fan.name}</h2>
          <p className="truncate text-xs text-muted">{typing ? "typing..." : "Made-up fan, scripted chat"}</p>
        </div>
        <div className="shrink-0 pr-2 text-right text-xs">
          <p className="font-semibold text-accent">{LEVELS[level]!.name}</p>
          <p className="text-muted">♥ {goal ? `${chat.hearts}/${goal.at}` : chat.hearts}</p>
        </div>
      </header>

      <div className="flex min-h-0 flex-1 flex-col side:flex-row">
        {/* A tap anywhere on the chat brings the next message at once. */}
        <div ref={scroller} role="log" aria-label="Messages" tabIndex={0} onClick={arrive} className="flex min-h-0 min-w-0 flex-1 flex-col gap-1.5 overflow-y-auto bg-panel px-3 py-3 outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-inset">
          <p className="mx-auto mb-2 max-w-xs rounded-xl bg-paper px-3 py-2 text-center text-xs text-muted">
            {fan.name} is an invented fan and this chat is written in advance. The facts about the stars are real.
          </p>
          {seen.map((msg, i) => (
            <Bubble key={msg.id} msg={msg} tail={seen[i + 1]?.from !== msg.from} onPhoto={photoLoaded} />
          ))}
          {typing && (
            <div className="flex w-fit gap-1 rounded-2xl rounded-bl-sm bg-paper px-4 py-3.5" aria-label={`${fan.name} is typing`}>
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
          ) : chat.now.input === "star" ? (
            <div className="grid max-h-[42dvh] grid-cols-3 gap-2 overflow-y-auto wide:grid-cols-5 side:max-h-none side:grid-cols-2">
              {starsOf(id).map((star) => (
                <button key={star.id} type="button" onClick={() => onStar(star.id)} className="overflow-hidden rounded-xl border border-line bg-panel outline-none focus-visible:ring-2 focus-visible:ring-accent">
                  <StarPhoto star={star} className="aspect-3/2 w-full" />
                  <span className="block truncate px-1 py-1 text-xs font-semibold">{star.name}</span>
                </button>
              ))}
            </div>
          ) : (
            <ul className="flex flex-col gap-1.5">
              {chat.now.choices?.map((choice, i) => (
                <li key={choice.say}>
                  <button
                    type="button"
                    onClick={() => {
                      if (choice.quiz === "right") sounds.playScore();
                      else if (choice.quiz === "wrong") sounds.playError();
                      else sounds.playMove();
                      onChoose(i);
                    }}
                    className="min-h-11 w-full rounded-2xl border-2 border-bubble bg-paper px-4 py-1.5 text-left font-semibold outline-none hover:bg-panel focus-visible:ring-2 focus-visible:ring-accent active:bg-panel"
                  >
                    {choice.say}
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </section>
  );
}

function Bubble({ msg, tail, onPhoto }: { msg: Msg; tail: boolean; onPhoto: () => void }) {
  if (msg.from === "note") return <p className="mx-auto my-1 rounded-full bg-paper px-3 py-1 text-xs font-bold text-accent">{msg.text}</p>;
  const star = msg.photo ? starById.get(msg.photo) : undefined;
  if (star) {
    return (
      <figure className="w-72 max-w-[82%] shrink-0 self-start overflow-hidden rounded-2xl rounded-bl-sm bg-paper">
        {/* The whole photo, so nobody in a group is cut off. Only very tall ones are trimmed. */}
        <StarPhoto star={star} onLoad={onPhoto} className="max-h-80 min-h-36 w-full" />
        <figcaption className="px-3 py-1.5">
          <span className="block text-sm font-bold">{star.name}</span>
          {star.photo && <span className="block text-[11px] leading-tight text-muted">{creditLine(star)}</span>}
        </figcaption>
      </figure>
    );
  }
  const mine = msg.from === "me";
  return (
    <div className={`max-w-[82%] ${mine ? "self-end" : "self-start"} ${msg.heart ? "mb-2.5" : ""} relative`}>
      <p className={`rounded-2xl px-3.5 py-2 leading-snug break-words ${mine ? `bg-bubble text-white ${tail ? "rounded-br-sm" : ""}` : `bg-paper ${tail ? "rounded-bl-sm" : ""}`}`}>
        {msg.text}
        {msg.fact && <span className="mt-1 block text-xs font-bold text-accent">★ Added to your scrapbook</span>}
      </p>
      {msg.heart && (
        <span className="absolute right-2 -bottom-2.5 rounded-full border border-line bg-paper px-1.5 text-xs leading-5 text-accent" role="img" aria-label="Liked">
          ♥
        </span>
      )}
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
