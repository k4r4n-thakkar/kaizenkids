import { REELS, type Level, type Reel } from "./curriculum";

export type TeacherTurn = {
  reply: string;
  askBack: string;
};

function currentReel(level: Level, reelId: string | null): Reel | null {
  const reels = REELS[level];
  if (!reelId) return reels[0] ?? null;
  return reels.find((reel) => reel.id === reelId) ?? reels[0] ?? null;
}

function includesAny(text: string, words: string[]): boolean {
  return words.some((word) => text.includes(word));
}

export function askTeacher(input: {
  message: string;
  level: Level;
  reelId: string | null;
  learnerName: string;
}): TeacherTurn {
  const text = input.message.trim().toLowerCase().slice(0, 280);
  const reel = currentReel(input.level, input.reelId);
  const name = input.learnerName || "friend";

  if (!reel) {
    return {
      reply: `I am here, ${name}. Ask me about sides, corners, or triangle families.`,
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
    return {
      reply: reel.simpler,
      askBack: "Can you say that back in your own words?",
    };
  }

  if (includesAny(text, ["example", "show me", "for instance", "like what"])) {
    return {
      reply: reel.example,
      askBack: "Can you find another example near you?",
    };
  }

  if (includesAny(text, ["why", "how come", "reason"])) {
    return {
      reply: reel.why,
      askBack: "What would happen if one side were missing?",
    };
  }

  if (includesAny(text, ["side", "sides"])) {
    return {
      reply: "A side is a straight edge. Walk around a triangle and you visit 3 sides, then you are back where you started.",
      askBack: "Where would you start counting?",
    };
  }

  if (includesAny(text, ["corner", "vertex", "vertices", "point"])) {
    return {
      reply: "A corner, or vertex, is the point where two sides meet. A triangle has 3 of them, even when it is turned.",
      askBack: "Can you point to each corner?",
    };
  }

  if (includesAny(text, ["equilateral", "isosceles", "scalene", "family", "equal"])) {
    return {
      reply:
        "Compare the three lengths. All equal is equilateral. Exactly two equal is isosceles. All different is scalene. The family is about lengths, not about which way the triangle points.",
      askBack: "If the sides are 4, 4, and 7, how many lengths match?",
    };
  }

  if (includesAny(text, ["right", "square corner", "angle", "book"])) {
    return {
      reply:
        "A right angle is a square corner, like the corner of a book. Hold that corner on the triangle. If they match, the triangle has a right angle.",
      askBack: "How many corners would you check?",
    };
  }

  if (includesAny(text, ["close", "stick", "length", "open"])) {
    return {
      reply:
        "Add the two shorter lengths. They must be longer than the longest side, or the sticks cannot meet. If they only just equal the long side, the shape lies flat and does not close.",
      askBack: "What is 3 + 4, and is that more than 6?",
    };
  }

  if (includesAny(text, ["circle", "square", "not a triangle", "rectangle"])) {
    return {
      reply:
        "A triangle needs straight sides, a closed path, and exactly 3 sides. A circle is curved. A square has 4 sides. An open path has a gap.",
      askBack: "Which of those three tests failed?",
    };
  }

  if (includesAny(text, ["hi", "hello", "hey"])) {
    return {
      reply: `Hello, ${name}. We are learning triangles today. ${reel.caption}`,
      askBack: "Want it simpler, an example, or the reason why?",
    };
  }

  return {
    reply: `${reel.why} Here is the idea on this card: ${reel.caption}`,
    askBack: "Ask me why, or ask for a simpler way to say it.",
  };
}
