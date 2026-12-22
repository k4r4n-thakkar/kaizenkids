export type Level = "sprout" | "grower" | "explorer";

export type SkillId = string;

export type Choice = {
  id: string;
  label: string;
};

export type Question = {
  id: string;
  skill: SkillId;
  prompt: string;
  choices: Choice[];
  answerId: string;
  explain: string;
  hint: string;
  difficulty: 1 | 2 | 3;
  scene: SceneId;
};

export type SceneId =
  | "pizza"
  | "count"
  | "spin"
  | "not-triangle"
  | "families"
  | "right-angle"
  | "sticks"
  | "flag"
  | "shapes"
  | "roof"
  | "angles"
  | "angle-sum"
  | "area-grid"
  | "half-rect"
  | "altitude"
  | "altitude-out"
  | "area-formula"
  | "midpoint"
  | "angle-bisector"
  | "pythagoras"
  | "point"
  | "point-line"
  | "segment"
  | "ray"
  | "straight-curve"
  | "angle-open"
  | "quads"
  | "circle-parts"
  | "polygons";

export type Reel = {
  id: string;
  title: string;
  kicker: string;
  narration: string;
  caption: string;
  simpler: string;
  example: string;
  why: string;
  scene: SceneId;
  accent: string;
  interact?: "count-sides" | "spot-triangle" | "spin" | "pick-family";
  checkpoint?: Question;
};

export const TOPIC = "triangles";

export const SKILL_LABELS: Record<string, string> = {
  recognize: "Spot a triangle",
  sides: "Count the sides",
  corners: "Find the corners",
  nonexample: "Tell what is not a triangle",
  "equal-sides": "Compare side lengths",
  "right-angle": "Notice a square corner",
  classify: "Sort triangle families",
  "close-shape": "See if sides can close",
  story: "Use triangles in a story",
};

export const LEVEL_COPY: Record<Level, { name: string; blurb: string }> = {
  sprout: {
    name: "Sprout",
    blurb: "We start with pictures, counting, and finding triangles around us.",
  },
  grower: {
    name: "Grower",
    blurb: "You already spot triangles. Today we look closely at sides, corners, and families.",
  },
  explorer: {
    name: "Explorer",
    blurb: "You are ready for puzzles: equal sides, square corners, and sides that can close.",
  },
};

export const PLACEMENT: Question[] = [
  {
    id: "p1",
    skill: "recognize",
    prompt: "Which picture shows a triangle?",
    choices: [
      { id: "a", label: "A slice of pizza" },
      { id: "b", label: "A round cookie" },
      { id: "c", label: "A square window" },
    ],
    answerId: "a",
    explain: "A pizza slice has 3 straight sides that meet. A cookie is round, and a window has 4 sides.",
    hint: "Look for 3 straight sides.",
    difficulty: 1,
    scene: "pizza",
  },
  {
    id: "p2",
    skill: "sides",
    prompt: "How many straight sides does a triangle have?",
    choices: [
      { id: "a", label: "2" },
      { id: "b", label: "3" },
      { id: "c", label: "4" },
    ],
    answerId: "b",
    explain: "Tri means three. A triangle always has 3 straight sides.",
    hint: "Tri means three.",
    difficulty: 1,
    scene: "count",
  },
  {
    id: "p3",
    skill: "corners",
    prompt: "How many corners does a triangle have?",
    choices: [
      { id: "a", label: "2 corners" },
      { id: "b", label: "3 corners" },
      { id: "c", label: "6 corners" },
    ],
    answerId: "b",
    explain: "Each pair of sides meets at a corner. Three sides make three corners.",
    hint: "Every place two sides meet is a corner.",
    difficulty: 2,
    scene: "count",
  },
  {
    id: "p4",
    skill: "nonexample",
    prompt: "Which one is not a triangle?",
    choices: [
      { id: "a", label: "A yield sign" },
      { id: "b", label: "A slice of pie" },
      { id: "c", label: "An open door drawn with 2 lines" },
    ],
    answerId: "c",
    explain: "Two lines cannot close a shape. A triangle needs 3 sides that meet.",
    hint: "A shape must be closed.",
    difficulty: 2,
    scene: "not-triangle",
  },
  {
    id: "p5",
    skill: "equal-sides",
    prompt: "A triangle has sides 5 cm, 5 cm, and 5 cm. What is special about it?",
    choices: [
      { id: "a", label: "All three sides are equal" },
      { id: "b", label: "It has a curved side" },
      { id: "c", label: "It has 4 corners" },
    ],
    answerId: "a",
    explain: "When all three sides match, we call it an equilateral triangle.",
    hint: "Compare the three lengths.",
    difficulty: 3,
    scene: "families",
  },
  {
    id: "p6",
    skill: "close-shape",
    prompt: "Can sticks of length 2, 2, and 5 make a closed triangle?",
    choices: [
      { id: "a", label: "Yes, any 3 sticks work" },
      { id: "b", label: "No, the short sticks cannot reach" },
      { id: "c", label: "Yes, if you bend the long stick" },
    ],
    answerId: "b",
    explain: "2 + 2 = 4, which is shorter than 5. The short sticks cannot meet, so the shape stays open.",
    hint: "Add the two short sticks. Can they beat the long stick?",
    difficulty: 3,
    scene: "sticks",
  },
];

const sproutReels: Reel[] = [
  {
    id: "s1",
    title: "Hello, triangle",
    kicker: "Look around",
    narration:
      "Hi, I am Tri. Today we learn one thing: triangles. Look at a pizza slice, a sail, and a roof. Each one has three straight sides. That is our secret for today.",
    caption: "A triangle is a shape with 3 straight sides that meet.",
    simpler: "A triangle is a closed shape. It has 3 straight sides. Count them with your finger.",
    example: "A yield sign, a sandwich cut corner to corner, and a slice of pie can all be triangles.",
    why: "Three straight sides that touch make the smallest closed shape with straight sides. That shape is a triangle.",
    scene: "pizza",
    accent: "#ff6b6b",
    interact: "spot-triangle",
  },
  {
    id: "s2",
    title: "Count with me",
    kicker: "Sides and corners",
    narration:
      "Put your finger on a side and walk around. One, two, three. Then find the pointy corners. A triangle has 3 sides and 3 corners. The corners are also called vertices.",
    caption: "3 sides. 3 corners. Always.",
    simpler: "Sides are the straight edges. Corners are the pointy places where sides meet.",
    example: "Draw a triangle. Trace the bottom, then up one side, then down the other. You visited 3 sides.",
    why: "Each side needs a partner to make a corner, and the path has to close. With 3 sides, you get 3 corners.",
    scene: "count",
    accent: "#7c5cff",
    interact: "count-sides",
    checkpoint: {
      id: "sc1",
      skill: "sides",
      prompt: "Tap the number of sides on this triangle.",
      choices: [
        { id: "2", label: "2" },
        { id: "3", label: "3" },
        { id: "4", label: "4" },
      ],
      answerId: "3",
      explain: "Yes. Walk around: 1, 2, 3.",
      hint: "Start at the bottom and walk all the way around.",
      difficulty: 1,
      scene: "count",
    },
  },
  {
    id: "s3",
    title: "Turn me around",
    kicker: "Still a triangle",
    narration:
      "Watch me spin. I can stand on a point, or lie on a side. I am still a triangle. Turning does not change the number of sides.",
    caption: "A triangle stays a triangle when it turns.",
    simpler: "Spin the picture. Count again. You still find 3 sides.",
    example: "A yield sign is a triangle pointing down. It is still a triangle.",
    why: "The sides and corners move with the shape. Their number stays the same.",
    scene: "spin",
    accent: "#1ecad3",
    interact: "spin",
  },
  {
    id: "s4",
    title: "Almost, but not",
    kicker: "Be a detective",
    narration:
      "Some pictures try to trick us. A circle has no straight sides. A square has 4 sides. An open path has a gap. None of those are triangles.",
    caption: "No gap. No curve. Exactly 3 straight sides.",
    simpler: "Ask three questions. Is it closed? Are the sides straight? Are there exactly 3?",
    example: "A smile is a curve, so it is not a triangle. A rectangle has 4 sides, so it is not a triangle.",
    why: "The name triangle is a promise: 3 straight sides, closed, no extras.",
    scene: "not-triangle",
    accent: "#ffc93c",
    checkpoint: {
      id: "sc2",
      skill: "nonexample",
      prompt: "Which one is not a triangle?",
      choices: [
        { id: "roof", label: "A roof with 3 straight sides" },
        { id: "circle", label: "A round clock" },
        { id: "sail", label: "A sail with 3 sides" },
      ],
      answerId: "circle",
      explain: "A clock is round. It has no straight sides.",
      hint: "Find the picture with no straight sides.",
      difficulty: 1,
      scene: "not-triangle",
    },
  },
  {
    id: "s5",
    title: "You found it",
    kicker: "Ready for questions",
    narration:
      "You can spot a triangle, count its sides, and say when a picture is not a triangle. Next I will ask a few questions, like a friendly quiz. Take your time.",
    caption: "Next: a short questionnaire. I will check every answer with you.",
    simpler: "We learned one topic: what a triangle is.",
    example: "If I show you a pizza slice, you can say triangle and tell me why.",
    why: "Checking your answers helps me see what to practice next time.",
    scene: "flag",
    accent: "#3ddc97",
  },
];

const growerReels: Reel[] = [
  {
    id: "g1",
    title: "The triangle promise",
    kicker: "One topic today",
    narration:
      "Today we study triangles only. A triangle is a closed shape with exactly 3 straight sides and 3 corners. We will look, count, compare, and explain how we know.",
    caption: "Closed. Straight sides. Exactly three.",
    simpler: "If a shape is closed and has 3 straight sides, it is a triangle.",
    example: "A roof truss, a hanger, and a slice of quesadilla can be triangles.",
    why: "Mathematicians name a shape by what stays true, not by which way it points.",
    scene: "roof",
    accent: "#ff6b6b",
    interact: "spot-triangle",
  },
  {
    id: "g2",
    title: "Walk the boundary",
    kicker: "Sides, vertices, corners",
    narration:
      "Trace the boundary. Each straight piece is a side. Each meeting point is a vertex, the math word for a corner. Three sides, three vertices. Turn the triangle. The count stays 3.",
    caption: "Vertices are the corners where sides meet.",
    simpler: "Side means edge. Vertex means corner. A triangle has 3 of each.",
    example: "On a yield sign, the three points are the vertices.",
    why: "A closed path of 3 segments must meet at 3 points. That is why the counts match.",
    scene: "count",
    accent: "#7c5cff",
    interact: "count-sides",
    checkpoint: {
      id: "gc1",
      skill: "corners",
      prompt: "A triangle is turned so it points down. How many vertices does it have?",
      choices: [
        { id: "2", label: "2" },
        { id: "3", label: "3" },
        { id: "4", label: "4" },
      ],
      answerId: "3",
      explain: "Turning does not remove a corner. It still has 3 vertices.",
      hint: "Count the meeting points, even if one points down.",
      difficulty: 2,
      scene: "spin",
    },
  },
  {
    id: "g3",
    title: "Triangle families",
    kicker: "Compare the sides",
    narration:
      "Now compare side lengths. If all 3 sides match, the triangle is equilateral. If exactly 2 sides match, it is isosceles. If no sides match, it is scalene. Same number of sides, different families.",
    caption: "All equal. Two equal. None equal.",
    simpler: "Look at the side lengths. Count how many lengths match.",
    example: "A triangle with sides 4, 4, and 4 is equilateral. Sides 5, 5, and 3 make an isosceles triangle.",
    why: "Equal sides often make equal base corners too. Comparing lengths is how we sort the family.",
    scene: "families",
    accent: "#1ecad3",
    interact: "pick-family",
    checkpoint: {
      id: "gc2",
      skill: "classify",
      prompt: "Sides 6, 6, and 6. Which family?",
      choices: [
        { id: "eq", label: "Equilateral" },
        { id: "iso", label: "Isosceles, only two equal" },
        { id: "sc", label: "Scalene" },
      ],
      answerId: "eq",
      explain: "All three lengths are 6, so the triangle is equilateral.",
      hint: "Are all three numbers the same?",
      difficulty: 2,
      scene: "families",
    },
  },
  {
    id: "g4",
    title: "The square corner",
    kicker: "A special angle",
    narration:
      "Some triangles have a square corner, like the corner of a book. That corner is a right angle. A triangle can have one right angle. It cannot have two, because the other corners would not have room to close.",
    caption: "A right angle fits the corner of a book.",
    simpler: "A square corner is a right angle. Check it with the corner of a page.",
    example: "A set square from a pencil case shows a right angle inside a triangle.",
    why: "The three corners of a triangle share a fixed amount of turning. One square corner leaves the rest to be smaller corners.",
    scene: "right-angle",
    accent: "#ffc93c",
    checkpoint: {
      id: "gc3",
      skill: "right-angle",
      prompt: "How can you check for a right angle?",
      choices: [
        { id: "book", label: "Compare it with a book corner" },
        { id: "color", label: "See if the triangle is red" },
        { id: "spin", label: "Spin it until it looks tall" },
      ],
      answerId: "book",
      explain: "A book corner is a right angle. If the triangle corner matches it, that corner is square.",
      hint: "Think of a square corner you already know.",
      difficulty: 2,
      scene: "right-angle",
    },
  },
  {
    id: "g5",
    title: "A pennant story",
    kicker: "Use what you know",
    narration:
      "A sports pennant is a triangle. It has 3 sides to sew, and 3 corners for tassels. If two sides are the same length, it is isosceles. Stories help us use the idea, not just repeat the word.",
    caption: "Name the shape, then use its sides and corners.",
    simpler: "First say it is a triangle. Then count sides or corners for the story.",
    example: "If each side needs 8 cm of ribbon, three sides need 24 cm.",
    why: "A story is a triangle idea wearing different clothes. We still count sides and corners.",
    scene: "flag",
    accent: "#3ddc97",
  },
  {
    id: "g6",
    title: "Show what you know",
    kicker: "Questionnaire next",
    narration:
      "You looked at the promise, the vertices, the families, and the square corner. Now a short questionnaire. I will mark each answer and tell you why.",
    caption: "Answer carefully. Mistakes show me what to teach again.",
    simpler: "The quiz covers today's triangle ideas.",
    example: "If a question feels tricky, use the hint. A hint is part of learning.",
    why: "A good teacher checks understanding before moving to a new topic.",
    scene: "shapes",
    accent: "#ff6b6b",
  },
];

const explorerReels: Reel[] = [
  {
    id: "e1",
    title: "What stays true",
    kicker: "Think like a mathematician",
    narration:
      "A triangle can be skinny, wide, or upside down. What stays true? Three straight sides, three vertices, and a closed path. Today we also ask when three lengths can even make a triangle.",
    caption: "Look for what does not change.",
    simpler: "However it turns, a triangle keeps 3 straight sides.",
    example: "A long thin triangle and a fat triangle are both triangles if the three sides close.",
    why: "Properties that survive turning and stretching of the picture are the ones worth remembering.",
    scene: "spin",
    accent: "#7c5cff",
    interact: "spin",
  },
  {
    id: "e2",
    title: "Sort with evidence",
    kicker: "Families and corners",
    narration:
      "Sort by sides: equilateral, isosceles, scalene. Then look at corners. A right triangle has one square corner. Say the evidence: which lengths match, and which corner matches a book.",
    caption: "Name the family, then give the evidence.",
    simpler: "Equal lengths tell the side family. A book corner tells a right angle.",
    example: "Sides 5, 5, 8 is isosceles. If one corner fits a book, it is also a right triangle.",
    why: "A triangle can belong to a side family and also have a special corner. Both facts can be true.",
    scene: "families",
    accent: "#1ecad3",
    interact: "pick-family",
    checkpoint: {
      id: "ec1",
      skill: "classify",
      prompt: "Sides 7, 4, and 6. Which family?",
      choices: [
        { id: "eq", label: "Equilateral" },
        { id: "iso", label: "Isosceles" },
        { id: "sc", label: "Scalene" },
      ],
      answerId: "sc",
      explain: "7, 4, and 6 are all different, so the triangle is scalene.",
      hint: "Do any two lengths match?",
      difficulty: 2,
      scene: "families",
    },
  },
  {
    id: "e3",
    title: "Will the sticks close?",
    kicker: "A famous puzzle",
    narration:
      "Take three sticks. The two shorter sticks must together be longer than the longest stick. If 2 plus 2 equals 4, and the third stick is 5, they cannot meet. The triangle stays open.",
    caption: "The two shorter sides must reach past the longest side.",
    simpler: "Add the two short lengths. If the sum is not bigger than the long side, they cannot close.",
    example: "Sticks 3, 4, and 5 close, because 3 + 4 is 7, which is more than 5.",
    why: "The shortest walk between the ends of the long stick is the long stick itself. The other two sides must be a longer walk, or they never meet.",
    scene: "sticks",
    accent: "#ff6b6b",
    interact: "count-sides",
    checkpoint: {
      id: "ec2",
      skill: "close-shape",
      prompt: "Can sides 3, 4, and 8 make a triangle?",
      choices: [
        { id: "yes", label: "Yes" },
        { id: "no", label: "No, 3 + 4 is not more than 8" },
        { id: "maybe", label: "Only if it is equilateral" },
      ],
      answerId: "no",
      explain: "3 + 4 = 7, and 7 is less than 8. The sides cannot close.",
      hint: "Add the two shorter sides.",
      difficulty: 3,
      scene: "sticks",
    },
  },
  {
    id: "e4",
    title: "One square corner",
    kicker: "Angles with room",
    narration:
      "A right triangle has one right angle. The other two corners are smaller. If a triangle tried to hold two square corners, the third corner would be squeezed shut. So one is the most a triangle can have.",
    caption: "A triangle can have at most one right angle.",
    simpler: "Check each corner with a book. You will find zero or one square corner.",
    example: "A drawing triangle from art class is a right triangle.",
    why: "The corners of a triangle always add up to the same total turn. Two square corners would use up that whole turn.",
    scene: "right-angle",
    accent: "#ffc93c",
    checkpoint: {
      id: "ec3",
      skill: "right-angle",
      prompt: "How many right angles can one triangle have?",
      choices: [
        { id: "0", label: "Only zero" },
        { id: "1", label: "At most one" },
        { id: "3", label: "Three" },
      ],
      answerId: "1",
      explain: "A triangle may have one right angle. Two would leave no room for the third corner.",
      hint: "Think about whether two book corners could fit.",
      difficulty: 3,
      scene: "right-angle",
    },
  },
  {
    id: "e5",
    title: "Ribbon on a pennant",
    kicker: "Two-step story",
    narration:
      "An isosceles pennant has sides 9 cm, 9 cm, and 6 cm. Ribbon goes all the way around. Add 9 + 9 + 6. The path is 24 cm. First name the family, then walk every side.",
    caption: "Around a triangle, add all three sides.",
    simpler: "To go around, add side plus side plus side.",
    example: "An equilateral pennant with side 5 cm needs 15 cm of ribbon.",
    why: "The distance around a shape is its perimeter. For a triangle, that means three side lengths.",
    scene: "flag",
    accent: "#3ddc97",
  },
  {
    id: "e6",
    title: "Your challenge quiz",
    kicker: "Explain how you know",
    narration:
      "The questionnaire asks you to spot, sort, and decide if sides can close. Choose an answer, then read why. If you want a harder path, I have challenge questions after a strong score.",
    caption: "Show the idea, not just the word.",
    simpler: "Read each question twice. Then choose.",
    example: "If a question gives lengths, try adding the shorter ones.",
    why: "Explaining why is how Russian maths lessons check real understanding.",
    scene: "shapes",
    accent: "#7c5cff",
  },
];

export const REELS: Record<Level, Reel[]> = {
  sprout: sproutReels,
  grower: growerReels,
  explorer: explorerReels,
};

const sproutQuiz: Question[] = [
  {
    id: "sq1",
    skill: "recognize",
    prompt: "Which shape is a triangle?",
    choices: [
      { id: "a", label: "A shape with 3 straight sides" },
      { id: "b", label: "A circle" },
      { id: "c", label: "A square" },
    ],
    answerId: "a",
    explain: "A triangle is the shape with 3 straight sides.",
    hint: "Count straight sides.",
    difficulty: 1,
    scene: "shapes",
  },
  {
    id: "sq2",
    skill: "sides",
    prompt: "How many sides does a triangle have?",
    choices: [
      { id: "a", label: "3" },
      { id: "b", label: "5" },
      { id: "c", label: "1" },
    ],
    answerId: "a",
    explain: "Every triangle has 3 sides.",
    hint: "Tri means three.",
    difficulty: 1,
    scene: "count",
  },
  {
    id: "sq3",
    skill: "corners",
    prompt: "How many corners does a triangle have?",
    choices: [
      { id: "a", label: "3" },
      { id: "b", label: "2" },
      { id: "c", label: "0" },
    ],
    answerId: "a",
    explain: "Three sides meet at 3 corners.",
    hint: "Look at the pointy places.",
    difficulty: 1,
    scene: "count",
  },
  {
    id: "sq4",
    skill: "nonexample",
    prompt: "A circle is a triangle. True or not?",
    choices: [
      { id: "a", label: "Not true. A circle is round." },
      { id: "b", label: "True, because it is a shape." },
      { id: "c", label: "True, if it is yellow." },
    ],
    answerId: "a",
    explain: "A circle has no straight sides, so it is not a triangle.",
    hint: "Does a circle have straight sides?",
    difficulty: 1,
    scene: "not-triangle",
  },
  {
    id: "sq5",
    skill: "recognize",
    prompt: "You turn a triangle upside down. What is it now?",
    choices: [
      { id: "a", label: "Still a triangle" },
      { id: "b", label: "A circle" },
      { id: "c", label: "A square" },
    ],
    answerId: "a",
    explain: "Turning does not change the 3 sides.",
    hint: "Count the sides after the turn.",
    difficulty: 2,
    scene: "spin",
  },
  {
    id: "sq6",
    skill: "story",
    prompt: "A pennant has 3 straight sides that meet. What shape is it?",
    choices: [
      { id: "a", label: "A triangle" },
      { id: "b", label: "A rectangle" },
      { id: "c", label: "A star with 5 points" },
    ],
    answerId: "a",
    explain: "Three straight sides that meet make a triangle.",
    hint: "Use the triangle promise.",
    difficulty: 1,
    scene: "flag",
  },
];

const growerQuiz: Question[] = [
  {
    id: "gq1",
    skill: "recognize",
    prompt: "Which statement is the triangle promise?",
    choices: [
      { id: "a", label: "Closed, 3 straight sides, 3 corners" },
      { id: "b", label: "Any shape with a point" },
      { id: "c", label: "A shape with 4 equal sides" },
    ],
    answerId: "a",
    explain: "A triangle is closed and has exactly 3 straight sides and 3 corners.",
    hint: "Remember closed, straight, and three.",
    difficulty: 1,
    scene: "roof",
  },
  {
    id: "gq2",
    skill: "corners",
    prompt: "What is a vertex?",
    choices: [
      { id: "a", label: "A corner where sides meet" },
      { id: "b", label: "The color of the triangle" },
      { id: "c", label: "A curved side" },
    ],
    answerId: "a",
    explain: "Vertex is the math word for a corner.",
    hint: "It is another name for a corner.",
    difficulty: 2,
    scene: "count",
  },
  {
    id: "gq3",
    skill: "classify",
    prompt: "Sides 4, 4, and 4. Which family?",
    choices: [
      { id: "a", label: "Equilateral" },
      { id: "b", label: "Scalene" },
      { id: "c", label: "Not a triangle" },
    ],
    answerId: "a",
    explain: "All three sides are equal, so it is equilateral.",
    hint: "Are all the lengths the same?",
    difficulty: 2,
    scene: "families",
  },
  {
    id: "gq4",
    skill: "classify",
    prompt: "Sides 5, 5, and 3. Which family?",
    choices: [
      { id: "a", label: "Isosceles" },
      { id: "b", label: "Equilateral" },
      { id: "c", label: "A circle" },
    ],
    answerId: "a",
    explain: "Exactly two sides match, so it is isosceles.",
    hint: "Count how many sides match.",
    difficulty: 2,
    scene: "families",
  },
  {
    id: "gq5",
    skill: "right-angle",
    prompt: "A triangle corner matches the corner of a book. What do we call that corner?",
    choices: [
      { id: "a", label: "A right angle" },
      { id: "b", label: "A curved angle" },
      { id: "c", label: "A vertex with no sides" },
    ],
    answerId: "a",
    explain: "A square corner like a book corner is a right angle.",
    hint: "Think of the book test.",
    difficulty: 2,
    scene: "right-angle",
  },
  {
    id: "gq6",
    skill: "nonexample",
    prompt: "Why is an open path of 3 lines not a triangle?",
    choices: [
      { id: "a", label: "A triangle must be closed" },
      { id: "b", label: "Triangles cannot have lines" },
      { id: "c", label: "It has too many colors" },
    ],
    answerId: "a",
    explain: "The sides must meet so the path closes.",
    hint: "Is there a gap?",
    difficulty: 2,
    scene: "not-triangle",
  },
  {
    id: "gq7",
    skill: "story",
    prompt: "A triangle pennant needs a tassel on each corner. How many tassels?",
    choices: [
      { id: "a", label: "3" },
      { id: "b", label: "2" },
      { id: "c", label: "4" },
    ],
    answerId: "a",
    explain: "One tassel per corner, and a triangle has 3 corners.",
    hint: "Corners and tassels match.",
    difficulty: 1,
    scene: "flag",
  },
  {
    id: "gq8",
    skill: "equal-sides",
    prompt: "Sides 6, 4, and 5. How many pairs of equal sides?",
    choices: [
      { id: "a", label: "None" },
      { id: "b", label: "One pair" },
      { id: "c", label: "Three pairs" },
    ],
    answerId: "a",
    explain: "6, 4, and 5 are all different, so no sides are equal. That family is scalene.",
    hint: "Compare each length.",
    difficulty: 3,
    scene: "families",
  },
];

const explorerQuiz: Question[] = [
  {
    id: "eq1",
    skill: "classify",
    prompt: "Sides 8, 5, and 8. Which family?",
    choices: [
      { id: "a", label: "Isosceles" },
      { id: "b", label: "Equilateral" },
      { id: "c", label: "Scalene" },
    ],
    answerId: "a",
    explain: "Two sides are 8 and one is 5, so the triangle is isosceles.",
    hint: "Exactly two lengths match.",
    difficulty: 2,
    scene: "families",
  },
  {
    id: "eq2",
    skill: "close-shape",
    prompt: "Can lengths 2, 3, and 6 make a triangle?",
    choices: [
      { id: "a", label: "No, 2 + 3 is not more than 6" },
      { id: "b", label: "Yes, any three lengths work" },
      { id: "c", label: "Yes, because 6 is the biggest" },
    ],
    answerId: "a",
    explain: "2 + 3 = 5, which is less than 6, so the sides cannot close.",
    hint: "Add the two shorter lengths.",
    difficulty: 3,
    scene: "sticks",
  },
  {
    id: "eq3",
    skill: "close-shape",
    prompt: "Can lengths 5, 5, and 6 make a triangle?",
    choices: [
      { id: "a", label: "Yes, 5 + 5 is more than 6" },
      { id: "b", label: "No, the sides are too short" },
      { id: "c", label: "Only if it has a curved side" },
    ],
    answerId: "a",
    explain: "5 + 5 = 10, which is more than 6, so the sides can close.",
    hint: "Check the shorter sides against the longest side.",
    difficulty: 3,
    scene: "sticks",
  },
  {
    id: "eq4",
    skill: "right-angle",
    prompt: "Can one triangle have two right angles?",
    choices: [
      { id: "a", label: "No. A triangle can have at most one." },
      { id: "b", label: "Yes, if it is equilateral." },
      { id: "c", label: "Yes, every triangle has two." },
    ],
    answerId: "a",
    explain: "Two square corners would leave no room for the triangle to close with a third corner.",
    hint: "Try to picture two book corners in one triangle.",
    difficulty: 3,
    scene: "right-angle",
  },
  {
    id: "eq5",
    skill: "story",
    prompt: "An equilateral pennant has side 5 cm. How much ribbon goes around it?",
    choices: [
      { id: "a", label: "15 cm" },
      { id: "b", label: "10 cm" },
      { id: "c", label: "5 cm" },
    ],
    answerId: "a",
    explain: "Around means all three sides: 5 + 5 + 5 = 15.",
    hint: "Add the side three times.",
    difficulty: 2,
    scene: "flag",
  },
  {
    id: "eq6",
    skill: "corners",
    prompt: "A triangle points left. How many vertices does it have?",
    choices: [
      { id: "a", label: "3" },
      { id: "b", label: "1" },
      { id: "c", label: "4" },
    ],
    answerId: "a",
    explain: "Direction does not change the 3 vertices.",
    hint: "Count meeting points, not the direction.",
    difficulty: 1,
    scene: "spin",
  },
  {
    id: "eq7",
    skill: "classify",
    prompt: "Which triangle is scalene?",
    choices: [
      { id: "a", label: "Sides 3, 4, and 6" },
      { id: "b", label: "Sides 4, 4, and 4" },
      { id: "c", label: "Sides 7, 7, and 2" },
    ],
    answerId: "a",
    explain: "3, 4, and 6 are all different, and 3 + 4 is more than 6, so it is a scalene triangle.",
    hint: "Find the one with no equal sides.",
    difficulty: 3,
    scene: "families",
  },
  {
    id: "eq8",
    skill: "story",
    prompt: "Sides 9, 9, and 6. What is the distance around, and which family?",
    choices: [
      { id: "a", label: "24 cm, isosceles" },
      { id: "b", label: "18 cm, equilateral" },
      { id: "c", label: "15 cm, scalene" },
    ],
    answerId: "a",
    explain: "9 + 9 + 6 = 24. Two sides match, so it is isosceles.",
    hint: "Add all three sides, then compare lengths.",
    difficulty: 3,
    scene: "flag",
  },
];

export const QUIZZES: Record<Level, Question[]> = {
  sprout: sproutQuiz,
  grower: growerQuiz,
  explorer: explorerQuiz,
};

export const CHALLENGE: Question[] = [
  {
    id: "ch1",
    skill: "close-shape",
    prompt: "Which set of sticks can close into a triangle?",
    choices: [
      { id: "a", label: "4, 5, and 6" },
      { id: "b", label: "2, 2, and 9" },
      { id: "c", label: "1, 2, and 8" },
    ],
    answerId: "a",
    explain: "4 + 5 = 9, which is more than 6. The other pairs are too short.",
    hint: "Test the two shorter sticks against the longest stick.",
    difficulty: 3,
    scene: "sticks",
  },
  {
    id: "ch2",
    skill: "story",
    prompt: "An isosceles triangle has equal sides of 7 cm and a base of 4 cm. What is the distance around?",
    choices: [
      { id: "a", label: "18 cm" },
      { id: "b", label: "11 cm" },
      { id: "c", label: "14 cm" },
    ],
    answerId: "a",
    explain: "7 + 7 + 4 = 18.",
    hint: "There are two sides of 7.",
    difficulty: 3,
    scene: "flag",
  },
];

export function questionsFor(level: Level, challenge: boolean): Question[] {
  return challenge ? [...QUIZZES[level], ...CHALLENGE] : QUIZZES[level];
}

export function findQuestion(id: string): Question | undefined {
  const all = [...PLACEMENT, ...QUIZZES.sprout, ...QUIZZES.grower, ...QUIZZES.explorer, ...CHALLENGE];
  for (const reel of [...REELS.sprout, ...REELS.grower, ...REELS.explorer]) {
    if (reel.checkpoint) all.push(reel.checkpoint);
  }
  return all.find((question) => question.id === id);
}

export function levelFromPlacement(score: number, grade: number): Level {
  let level: Level = "grower";
  if (score <= 6) level = "sprout";
  else if (score >= 11) level = "explorer";
  if (grade <= 2 && level === "explorer" && score < 13) level = "grower";
  if (grade >= 6 && level === "sprout" && score >= 5) level = "grower";
  return level;
}

export function placementScore(answers: { questionId: string; choiceId: string }[]): number {
  let score = 0;
  for (const answer of answers) {
    const question = PLACEMENT.find((item) => item.id === answer.questionId);
    if (question && question.answerId === answer.choiceId) score += question.difficulty;
  }
  return score;
}

export const AVATARS = [
  { id: "fox", label: "Fox", emoji: "🦊" },
  { id: "owl", label: "Owl", emoji: "🦉" },
  { id: "frog", label: "Frog", emoji: "🐸" },
  { id: "star", label: "Star", emoji: "⭐" },
  { id: "rocket", label: "Rocket", emoji: "🚀" },
  { id: "cat", label: "Cat", emoji: "🐱" },
] as const;
