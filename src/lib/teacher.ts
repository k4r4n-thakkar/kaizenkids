import type { Level, Reel } from "./curriculum";
import { getPack } from "./ladder";

export type TeacherTurn = {
  reply: string;
  askBack: string;
};

function currentReel(topicId: string, level: Level, reelId: string | null): Reel | null {
  const reels = getPack(topicId)?.reels[level] ?? [];
  if (!reelId) return reels[0] ?? null;
  return reels.find((reel) => reel.id === reelId) ?? reels[0] ?? null;
}

function includesAny(text: string, words: string[]): boolean {
  return words.some((word) => text.includes(word));
}

export function askTeacher(input: {
  message: string;
  topicId: string;
  level: Level;
  reelId: string | null;
  learnerName: string;
}): TeacherTurn {
  const text = input.message.trim().toLowerCase().slice(0, 280);
  const pack = getPack(input.topicId);
  const reel = currentReel(input.topicId, input.level, input.reelId);
  const name = input.learnerName || "friend";
  const topicTitle = pack?.title ?? "this topic";

  if (!reel) {
    return {
      reply: `I am here, ${name}. Ask me about ${topicTitle}.`,
      askBack: "What should we look at first?",
    };
  }

  if (text.length === 0) {
    return {
      reply: `Tell me what feels fuzzy, ${name}. I can say it more simply, give an example, or explain why.`,
      askBack: "Which part should we try again?",
    };
  }

  if (includesAny(text, ["simpler", "simple", "don't understand", "do not understand", "confused", "help"])) {
    return { reply: reel.simpler, askBack: "Can you say that back in your own words?" };
  }
  if (includesAny(text, ["example", "show me", "for instance", "like what"])) {
    return { reply: reel.example, askBack: "Can you find another example near you?" };
  }
  if (includesAny(text, ["why", "how come", "reason"])) {
    return { reply: reel.why, askBack: "What did you compare it with?" };
  }
  if (includesAny(text, ["hi", "hello", "hey"])) {
    return {
      reply: `Hello, ${name}. Today we are learning ${topicTitle}. ${reel.caption}`,
      askBack: "Want it simpler, an example, or the reason why?",
    };
  }

  return {
    reply: `${reel.why} Here is the idea on this card: ${reel.caption}`,
    askBack: "Ask me why, or ask for a simpler way to say it.",
  };
}
