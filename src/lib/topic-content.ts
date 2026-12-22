import type { Level, Question, Reel, SceneId } from "./curriculum";

type Card = {
  title: string;
  caption: string;
  narration: string;
  scene: SceneId;
  check?: [string, string, string, string, string];
};

function q(
  id: string,
  skill: string,
  prompt: string,
  choices: [string, string, string],
  answer: "a" | "b" | "c",
  explain: string,
  scene: SceneId,
  difficulty: 1 | 2 | 3 = 2,
): Question {
  return {
    id,
    skill,
    prompt,
    choices: [
      { id: "a", label: choices[0] },
      { id: "b", label: choices[1] },
      { id: "c", label: choices[2] },
    ],
    answerId: answer,
    explain,
    hint: "Look at the picture, then compare the choices.",
    difficulty,
    scene,
  };
}

function cards(prefix: string, skill: string, items: Card[]): Reel[] {
  const accents = ["#ff6b6b", "#7c5cff", "#1ecad3", "#ffc93c", "#3ddc97"];
  return items.map((item, index) => ({
    id: `${prefix}${index + 1}`,
    title: item.title,
    kicker: "One idea on this card",
    narration: item.narration,
    caption: item.caption,
    simpler: item.caption,
    example: item.narration,
    why: item.caption,
    scene: item.scene,
    accent: accents[index % accents.length],
    checkpoint: item.check
      ? q(`${prefix}${index + 1}c`, skill, item.check[0], [item.check[1], item.check[2], item.check[3]], item.check[4] as "a" | "b" | "c", item.caption, item.scene, 1)
      : undefined,
  }));
}

export type TopicPack = {
  id: string;
  title: string;
  idea: string;
  skills: Record<string, string>;
  placement: Question[];
  reels: Record<Level, Reel[]>;
  quizzes: Record<Level, Question[]>;
  challenge: Question[];
  warmup: Question[];
};

function pack(input: {
  id: string;
  title: string;
  idea: string;
  skill: string;
  skillLabel: string;
  scene: SceneId;
  placement: Question[];
  sprout: Card[];
  grower: Card[];
  explorer: Card[];
  quiz: Record<Level, Question[]>;
  challenge: Question[];
  warmup: Question[];
}): TopicPack {
  return {
    id: input.id,
    title: input.title,
    idea: input.idea,
    skills: { [input.skill]: input.skillLabel },
    placement: input.placement,
    reels: {
      sprout: cards(`${input.id}-s`, input.skill, input.sprout),
      grower: cards(`${input.id}-g`, input.skill, input.grower),
      explorer: cards(`${input.id}-e`, input.skill, input.explorer),
    },
    quizzes: input.quiz,
    challenge: input.challenge,
    warmup: input.warmup,
  };
}

export const LATER_TOPICS: TopicPack[] = [
  pack({
    id: "angles",
    title: "Angles",
    idea: "An angle is the opening where two sides meet.",
    skill: "angles",
    skillLabel: "Compare and name angles",
    scene: "angles",
    placement: [
      q("an-p1", "angles", "What is an angle?", ["The opening where two sides meet", "The color of a side", "A curved edge"], "a", "An angle is the opening at a corner.", "angles", 1),
      q("an-p2", "angles", "A square corner is called…", ["A right angle", "A curved angle", "No angle"], "a", "A square corner is a right angle.", "right-angle", 1),
      q("an-p3", "angles", "An angle smaller than a square corner is…", ["Acute", "Obtuse", "A full turn"], "a", "Smaller than a right angle is acute.", "angles", 2),
      q("an-p4", "angles", "The three corners of a triangle together make…", ["A straight line", "A circle", "Four right angles"], "a", "The three corners fit together into a straight line.", "angle-sum", 3),
    ],
    sprout: [
      { title: "Corners open", caption: "An angle is the opening between two sides.", narration: "Look at a corner. The two sides open like a door. That opening is an angle. A wide door makes a big angle.", scene: "angles", check: ["What makes an angle bigger?", "A wider opening", "A brighter color", "A longer name", "a"] },
      { title: "The square corner", caption: "A book corner is a right angle.", narration: "Hold a book corner on a triangle corner. If they match, the triangle has a right angle.", scene: "right-angle" },
      { title: "Smaller and larger", caption: "Smaller than a square corner is acute. Larger is obtuse.", narration: "If the opening is smaller than the book corner, we call it acute. If it is larger, we call it obtuse.", scene: "angles", check: ["An opening smaller than a book corner is…", "Acute", "Obtuse", "Straight", "a"] },
      { title: "Three corners", caption: "Every triangle has three angles.", narration: "A triangle has three corners, so it has three angles. Next we will check what you noticed.", scene: "angle-sum" },
    ],
    grower: [
      { title: "Name the opening", caption: "Acute is smaller than a right angle. Obtuse is larger.", narration: "Compare each corner with a book. Smaller is acute. The same is right. Larger is obtuse.", scene: "angles", check: ["A corner larger than a book corner is…", "Obtuse", "Acute", "A side", "a"] },
      { title: "One right angle", caption: "A triangle can have one right angle.", narration: "A right triangle has one square corner. The other two corners are acute, because they have less room.", scene: "right-angle" },
      { title: "Corners fit together", caption: "The three angles of a triangle make a straight line.", narration: "Tear or trace the three corners and place them side by side. They make a straight line. That is why the angles belong together.", scene: "angle-sum", check: ["Placing the three corners together makes…", "A straight line", "A circle", "A square", "a"] },
      { title: "Use the names", caption: "Name the angle by comparing it with a square corner.", narration: "When a question shows a corner, compare it with a book corner before you choose acute, right, or obtuse.", scene: "angles" },
    ],
    explorer: [
      { title: "Measure by comparing", caption: "Compare first. Name the angle after.", narration: "You do not need a protractor yet. A square corner is enough to sort acute, right, and obtuse.", scene: "angles" },
      { title: "A straight line", caption: "Three triangle angles together make a straight angle.", narration: "A straight line is a straight angle. The three corners of any triangle fill that straight angle exactly.", scene: "angle-sum", check: ["Why can a triangle have only one right angle?", "The other corners still need room", "A triangle has four corners", "Every corner must be right", "a"] },
      { title: "Obtuse triangles", caption: "A triangle can have one obtuse angle.", narration: "If one corner is obtuse, the other two must be acute. There is not enough room for two obtuse corners.", scene: "angles", check: ["How many obtuse angles can one triangle have?", "At most one", "Two", "Three", "a"] },
      { title: "Explain the fit", caption: "Say how you know, not only the name.", narration: "A strong answer names the angle and says what you compared it with.", scene: "angle-sum" },
    ],
    quiz: {
      sprout: [
        q("an-sq1", "angles", "An angle is…", ["The opening between two sides", "A curved side", "The middle of a side"], "a", "The opening at a corner is the angle.", "angles", 1),
        q("an-sq2", "angles", "A book corner shows…", ["A right angle", "An acute angle only", "No angle"], "a", "A book corner is a right angle.", "right-angle", 1),
        q("an-sq3", "angles", "How many angles does a triangle have?", ["3", "2", "4"], "a", "Three corners make three angles.", "angle-sum", 1),
        q("an-sq4", "angles", "A small opening is…", ["Acute", "Obtuse", "A side"], "a", "Smaller than a square corner is acute.", "angles", 2),
        q("an-sq5", "angles", "A wide opening, larger than a book corner, is…", ["Obtuse", "Acute", "Closed"], "a", "Larger than a right angle is obtuse.", "angles", 2),
      ],
      grower: [
        q("an-gq1", "angles", "Which angle matches a book corner?", ["Right", "Acute", "Obtuse"], "a", "A matching square corner is a right angle.", "right-angle", 1),
        q("an-gq2", "angles", "The other two angles in a right triangle are…", ["Acute", "Obtuse", "Right"], "a", "After one right angle, the other corners are smaller.", "right-angle", 2),
        q("an-gq3", "angles", "The three angles of a triangle together make…", ["A straight line", "A full circle", "Two squares"], "a", "They fit into a straight angle.", "angle-sum", 2),
        q("an-gq4", "angles", "An obtuse angle is…", ["Larger than a right angle", "Smaller than a right angle", "Exactly a right angle"], "a", "Obtuse means larger than a square corner.", "angles", 2),
        q("an-gq5", "angles", "Can a triangle have two right angles?", ["No", "Yes, always", "Only if it is equilateral"], "a", "Two right angles would leave no room for the third corner.", "angle-sum", 3),
      ],
      explorer: [
        q("an-eq1", "angles", "One angle is obtuse. The other two must be…", ["Acute", "Obtuse", "Right"], "a", "There is room for only one obtuse angle.", "angles", 2),
        q("an-eq2", "angles", "Why do the three angles make a straight line?", ["They fill a straight angle exactly", "Triangles have no corners", "Lines are always curved"], "a", "Placed together, the three corners form a straight angle.", "angle-sum", 3),
        q("an-eq3", "angles", "A triangle has angles that are all smaller than a book corner. It is…", ["Acute", "Right", "Obtuse"], "a", "All three angles are acute.", "angles", 2),
        q("an-eq4", "angles", "What should you compare an angle with first?", ["A square corner", "The color of the triangle", "The longest name"], "a", "A square corner sorts acute, right, and obtuse.", "right-angle", 1),
        q("an-eq5", "angles", "Two angles are acute and one is right. The triangle is…", ["A right triangle", "An obtuse triangle", "Not a triangle"], "a", "One right angle makes a right triangle.", "right-angle", 2),
      ],
    },
    challenge: [
      q("an-ch1", "angles", "A triangle has one obtuse angle. What must be true?", ["The other two angles are acute", "All three angles are obtuse", "It has four corners"], "a", "Only one corner can be obtuse.", "angles", 3),
      q("an-ch2", "angles", "If two corners already make a right angle together, the third corner is…", ["Also a right angle, because the three make a straight line", "Obtuse", "Missing"], "a", "A straight line is two right angles. The leftover corner is a right angle.", "angle-sum", 3),
    ],
    warmup: [
      q("an-w1", "recognize", "How many corners does a triangle have?", ["3", "2", "5"], "a", "A triangle has 3 corners.", "count", 1),
      q("an-w2", "right-angle", "A book corner is…", ["A square corner", "A curved side", "An open gap"], "a", "We already used the book corner as a right angle.", "right-angle", 1),
    ],
  }),
  pack({
    id: "area",
    title: "Area",
    idea: "Area is how much surface a triangle covers.",
    skill: "area",
    skillLabel: "Find the area a triangle covers",
    scene: "area-grid",
    placement: [
      q("ar-p1", "area", "Area tells us…", ["How much surface a shape covers", "How many corners it has", "Which way it points"], "a", "Area is the covering.", "area-grid", 1),
      q("ar-p2", "area", "A triangle covers 6 squares. Its area is…", ["6 square units", "6 sides", "3 corners"], "a", "Count the squares it covers.", "area-grid", 1),
      q("ar-p3", "area", "A triangle on the same base and height as a rectangle covers…", ["Half the rectangle", "The whole rectangle", "Twice the rectangle"], "a", "The triangle is half of that rectangle.", "half-rect", 2),
      q("ar-p4", "area", "A rectangle is 4 squares by 3 squares. A triangle that is half of it covers…", ["6 squares", "12 squares", "7 squares"], "a", "4 times 3 is 12, and half of 12 is 6.", "half-rect", 3),
    ],
    sprout: [
      { title: "What area means", caption: "Area is the surface inside the sides.", narration: "Imagine covering a triangle with square tiles. The number of tiles is the area.", scene: "area-grid", check: ["Area counts…", "The surface covered", "Only the corners", "The color", "a"] },
      { title: "Count the squares", caption: "Count whole squares, then leftover halves.", narration: "If a triangle covers 4 whole squares, its area is 4 square units.", scene: "area-grid" },
      { title: "Half a rectangle", caption: "A triangle can be half of a rectangle.", narration: "Draw a rectangle around a triangle that sits on the rectangle's base. The triangle covers half.", scene: "half-rect", check: ["The triangle covers…", "Half the rectangle", "The whole rectangle", "None of it", "a"] },
      { title: "Same covering", caption: "Turning a triangle does not change how much it covers.", narration: "Area stays the same when the triangle turns, because the covering stays the same.", scene: "area-grid" },
    ],
    grower: [
      { title: "Cover and count", caption: "Area is measured in square units.", narration: "Sides are lengths. Area is a covering, so we count square units.", scene: "area-grid" },
      { title: "Half the rectangle", caption: "Same base and same height: the triangle is half the rectangle.", narration: "A rectangle that is 6 by 4 covers 24 squares. The matching triangle covers 12.", scene: "half-rect", check: ["A 6 by 4 rectangle has area 24. The matching triangle has area…", "12", "24", "10", "a"] },
      { title: "Two halves", caption: "Two matching triangles make the rectangle.", narration: "Cut the rectangle along a diagonal. You get two triangles with the same area.", scene: "half-rect" },
      { title: "Check by counting", caption: "If you can count the squares, you can check the area.", narration: "After you find an area, count the squares in the picture to see if the number agrees.", scene: "area-grid", check: ["Why count squares after finding an area?", "To check the covering", "To change the color", "To erase a side", "a"] },
    ],
    explorer: [
      { title: "Same base, same height", caption: "Triangles with the same base and height have the same area.", narration: "Slide the top corner sideways but keep the height. The covering stays the same.", scene: "half-rect", check: ["If the base and height stay the same, the area…", "Stays the same", "Doubles", "Becomes zero", "a"] },
      { title: "Half, then check", caption: "Find the rectangle, then take half.", narration: "For a triangle that matches a rectangle, area of the rectangle divided by 2 is the triangle's area.", scene: "half-rect" },
      { title: "Leftover halves", caption: "A half square counts as one half.", narration: "When a triangle cuts a square, two half squares make one whole square.", scene: "area-grid" },
      { title: "Explain the half", caption: "The triangle is half because two copies fill the rectangle.", narration: "Say why it is half: a second matching triangle fills the rest of the rectangle.", scene: "half-rect" },
    ],
    quiz: {
      sprout: [
        q("ar-sq1", "area", "Area is…", ["The surface a shape covers", "The number of corners", "The name of a side"], "a", "Area is the covering inside.", "area-grid", 1),
        q("ar-sq2", "area", "A triangle covers 5 squares. Its area is…", ["5 square units", "5 sides", "2"], "a", "Count the covered squares.", "area-grid", 1),
        q("ar-sq3", "area", "A triangle that is half of a rectangle covers…", ["Half as much", "Twice as much", "Nothing"], "a", "Half the rectangle means half the area.", "half-rect", 2),
        q("ar-sq4", "area", "We measure area in…", ["Square units", "Only corners", "Colors"], "a", "A covering is counted in squares.", "area-grid", 1),
        q("ar-sq5", "area", "A rectangle covers 8 squares. Half of it is…", ["4 squares", "8 squares", "16 squares"], "a", "Half of 8 is 4.", "half-rect", 2),
      ],
      grower: [
        q("ar-gq1", "area", "A 4 by 3 rectangle covers…", ["12 squares", "7 squares", "4 squares"], "a", "4 times 3 is 12.", "half-rect", 2),
        q("ar-gq2", "area", "The matching triangle covers…", ["6 squares", "12 squares", "3 squares"], "a", "Half of 12 is 6.", "half-rect", 2),
        q("ar-gq3", "area", "Two matching triangles make…", ["The rectangle", "A circle", "One side"], "a", "The two halves fill the rectangle.", "half-rect", 1),
        q("ar-gq4", "area", "Area and the number of sides are…", ["Different ideas", "Always the same number", "Both colors"], "a", "Sides are edges. Area is covering.", "area-grid", 2),
        q("ar-gq5", "area", "A rectangle of area 10 has a matching triangle of area…", ["5", "10", "20"], "a", "Half of 10 is 5.", "half-rect", 2),
      ],
      explorer: [
        q("ar-eq1", "area", "Same base and same height means…", ["Same area", "Same color", "Same name only"], "a", "The covering stays the same.", "half-rect", 2),
        q("ar-eq2", "area", "A rectangle covers 18. The matching triangle covers…", ["9", "18", "36"], "a", "Half of 18 is 9.", "half-rect", 2),
        q("ar-eq3", "area", "Why is the triangle half the rectangle?", ["A matching triangle fills the other half", "Triangles have no area", "Rectangles are always empty"], "a", "Two equal triangles make the rectangle.", "half-rect", 3),
        q("ar-eq4", "area", "Two half squares count as…", ["1 whole square", "2 whole squares", "Half a corner"], "a", "Two halves make one.", "area-grid", 2),
        q("ar-eq5", "area", "Sliding the top corner sideways, with the same height,…", ["Keeps the area", "Doubles the area", "Removes the base"], "a", "Same base and height keep the same area.", "half-rect", 3),
      ],
    },
    challenge: [
      q("ar-ch1", "area", "A rectangle is 8 by 5. The matching triangle covers…", ["20 squares", "40 squares", "13 squares"], "a", "8 times 5 is 40, and half is 20.", "half-rect", 3),
      q("ar-ch2", "area", "Two triangles share a base and a height. Their areas are…", ["Equal", "Always different", "Zero"], "a", "Same base and height, same area.", "half-rect", 3),
    ],
    warmup: [
      q("ar-w1", "angles", "A square corner is…", ["A right angle", "An acute angle", "A side"], "a", "Area pictures often sit on a square corner.", "right-angle", 1),
      q("ar-w2", "sides", "A triangle has how many sides?", ["3", "4", "2"], "a", "We still count 3 sides.", "count", 1),
    ],
  }),
  pack({
    id: "altitude",
    title: "Altitude",
    idea: "An altitude is the square drop from a vertex to the opposite side.",
    skill: "altitude",
    skillLabel: "Find and use an altitude",
    scene: "altitude",
    placement: [
      q("al-p1", "altitude", "An altitude meets the base at…", ["A square corner", "A curved corner", "No corner"], "a", "The altitude is perpendicular to the base.", "altitude", 1),
      q("al-p2", "altitude", "The altitude goes from…", ["A vertex to the opposite side", "One color to another", "A corner to nowhere"], "a", "It drops from a vertex to the opposite side.", "altitude", 1),
      q("al-p3", "altitude", "The height of a triangle is…", ["The length of the altitude", "The number of corners", "The color"], "a", "Height is how long the altitude is.", "altitude", 2),
      q("al-p4", "altitude", "In a leaning triangle, the altitude can…", ["Land outside the triangle", "Become a circle", "Disappear"], "a", "For an obtuse triangle, the altitude can fall outside.", "altitude-out", 3),
    ],
    sprout: [
      { title: "A straight drop", caption: "The altitude drops straight down to the base.", narration: "Stand a triangle on one side. That side is the base. The altitude falls straight from the top corner to the base.", scene: "altitude", check: ["The altitude falls…", "Straight to the base", "Around in a circle", "Off the page only", "a"] },
      { title: "Square corner", caption: "The altitude meets the base at a right angle.", narration: "Check the meeting place with a book corner. The altitude makes a square corner with the base.", scene: "altitude" },
      { title: "Height", caption: "The height is the length of the altitude.", narration: "If the altitude is 4 squares tall, the height is 4.", scene: "altitude", check: ["Height means…", "The length of the altitude", "The number of colors", "A curved side", "a"] },
      { title: "Any side can be the base", caption: "Choose a base, then drop the altitude to it.", narration: "A triangle has three possible bases. Each base has its own altitude.", scene: "altitude" },
    ],
    grower: [
      { title: "Perpendicular", caption: "Perpendicular means meeting at a right angle.", narration: "The altitude is perpendicular to the base. That is the square-corner test again.", scene: "altitude", check: ["Perpendicular means…", "Meeting at a right angle", "Meeting in a curve", "Not meeting", "a"] },
      { title: "From vertex to side", caption: "One end is a vertex. The other end is on the opposite side.", narration: "Draw from the opposite vertex straight to the base line.", scene: "altitude" },
      { title: "Inside the triangle", caption: "In a neat triangle, the altitude lands inside.", narration: "If both base corners are acute, the altitude lands between them, inside the triangle.", scene: "altitude" },
      { title: "Measure the height", caption: "Count squares along the altitude to find the height.", narration: "The height is not always a slanted side. It is the straight drop.", scene: "altitude", check: ["Is a slanted side always the height?", "No, height is the straight drop", "Yes, always", "Only if it is red", "a"] },
    ],
    explorer: [
      { title: "When the triangle leans", caption: "An obtuse triangle can send the altitude outside.", narration: "Extend the base line. The square drop from the opposite vertex may land beyond the triangle.", scene: "altitude-out", check: ["Where can an altitude land in an obtuse triangle?", "Outside, on the extended base", "Only on a circle", "Nowhere", "a"] },
      { title: "Still a right angle", caption: "Outside or inside, the altitude still meets the base line at a right angle.", narration: "The test does not change. The altitude is perpendicular to the line of the base.", scene: "altitude-out" },
      { title: "Three altitudes", caption: "Each side can be the base.", narration: "You can draw three altitudes, one for each side.", scene: "altitude" },
      { title: "Say which base", caption: "Name the base before you name the height.", narration: "A height belongs to a chosen base. Say both.", scene: "altitude", check: ["Before measuring height, you should…", "Choose the base", "Change the color", "Erase a vertex", "a"] },
    ],
    quiz: {
      sprout: [
        q("al-sq1", "altitude", "The altitude meets the base at…", ["A square corner", "A curve", "A gap"], "a", "It makes a right angle with the base.", "altitude", 1),
        q("al-sq2", "altitude", "Height is…", ["The length of the altitude", "A color", "A vertex only"], "a", "Height is the altitude's length.", "altitude", 1),
        q("al-sq3", "altitude", "The altitude starts at…", ["The opposite vertex", "The middle of a circle", "A color"], "a", "It drops from the opposite corner.", "altitude", 1),
        q("al-sq4", "altitude", "The side the triangle stands on is often called…", ["The base", "The angle only", "The area"], "a", "The base is the side we measure the height from.", "altitude", 2),
        q("al-sq5", "altitude", "A book corner helps check…", ["That the altitude meets the base squarely", "The triangle's color", "The learner's name"], "a", "The meeting angle should match a book corner.", "altitude", 2),
      ],
      grower: [
        q("al-gq1", "altitude", "Perpendicular means…", ["Meeting at a right angle", "Parallel and never meeting", "Curved"], "a", "The altitude is perpendicular to the base.", "altitude", 2),
        q("al-gq2", "altitude", "A slanted side is…", ["Not always the height", "Always the height", "Never a side"], "a", "Height is the straight drop.", "altitude", 2),
        q("al-gq3", "altitude", "How many altitudes can a triangle have?", ["3", "1", "0"], "a", "Each side can be a base.", "altitude", 2),
        q("al-gq4", "altitude", "If both base angles are acute, the altitude lands…", ["Inside the triangle", "On a circle", "Outside always"], "a", "It lands between the base corners.", "altitude", 2),
        q("al-gq5", "altitude", "Height 5 means the altitude is…", ["5 units long", "5 corners", "5 colors"], "a", "Height is a length.", "altitude", 1),
      ],
      explorer: [
        q("al-eq1", "altitude", "In an obtuse triangle, an altitude may…", ["Fall outside the triangle", "Become curved", "Lose its right angle"], "a", "Extend the base and drop the perpendicular.", "altitude-out", 3),
        q("al-eq2", "altitude", "Even outside, the altitude meets the base line at…", ["A right angle", "An acute angle only", "No angle"], "a", "Perpendicular still means a right angle.", "altitude-out", 2),
        q("al-eq3", "altitude", "Why name the base first?", ["The height depends on the chosen base", "Bases have colors", "Vertices cannot be named"], "a", "Each base has its own altitude.", "altitude", 2),
        q("al-eq4", "altitude", "An altitude is drawn to…", ["The line of the opposite side", "A random point", "The title of the lesson"], "a", "It meets the opposite side or its extension.", "altitude-out", 2),
        q("al-eq5", "altitude", "A right triangle's altitude to the hypotenuse…", ["Still meets at a right angle", "Is always a curve", "Is never drawn"], "a", "Every altitude is perpendicular to its base.", "altitude", 3),
      ],
    },
    challenge: [
      q("al-ch1", "altitude", "The base is extended and the altitude lands beyond the triangle. The triangle is likely…", ["Obtuse", "A circle", "Missing a side"], "a", "An obtuse angle can push the altitude outside.", "altitude-out", 3),
      q("al-ch2", "altitude", "You change the base. What else can change?", ["Which segment is the altitude", "The number of sides", "The fact that it is a triangle"], "a", "A new base gets its own altitude.", "altitude", 3),
    ],
    warmup: [
      q("al-w1", "area", "Area is…", ["The surface covered", "A corner name", "A color"], "a", "Height will later help us find area.", "area-grid", 1),
      q("al-w2", "angles", "A right angle matches…", ["A book corner", "A curve", "A gap"], "a", "Altitude uses that square corner.", "right-angle", 1),
    ],
  }),
  pack({
    id: "area-height",
    title: "Area with height",
    idea: "Area of a triangle is half of base times height.",
    skill: "area-height",
    skillLabel: "Use base and height to find area",
    scene: "area-formula",
    placement: [
      q("ah-p1", "area-height", "To use the area rule, you need…", ["A base and the matching height", "Only the color", "Only one corner"], "a", "Base and matching height belong together.", "area-formula", 1),
      q("ah-p2", "area-height", "Base 6 and height 4. Base times height is…", ["24", "10", "2"], "a", "6 times 4 is 24.", "area-formula", 1),
      q("ah-p3", "area-height", "The triangle's area is…", ["Half of base times height", "Base plus height", "Only the height"], "a", "Take half of base times height.", "area-formula", 2),
      q("ah-p4", "area-height", "Base 6, height 4. The area is…", ["12", "24", "10"], "a", "Half of 24 is 12.", "area-formula", 3),
    ],
    sprout: [
      { title: "Two measurements", caption: "Use the base and the height that belongs to it.", narration: "Find the base. Then find the altitude to that base. Those two lengths are the pair we need.", scene: "area-formula", check: ["Which pair do we use?", "Base and matching height", "Two colors", "Two names", "a"] },
      { title: "Multiply", caption: "Base times height is the rectangle.", narration: "Base 4 and height 3 make a rectangle of 12 squares.", scene: "half-rect" },
      { title: "Take half", caption: "The triangle is half of that rectangle.", narration: "Half of 12 is 6. So the triangle's area is 6 square units.", scene: "area-formula", check: ["Half of 12 is…", "6", "12", "24", "a"] },
      { title: "Square units", caption: "Write the area in square units.", narration: "Area answers use square units, because we counted a covering.", scene: "area-grid" },
    ],
    grower: [
      { title: "The rule", caption: "Area = half of base × height.", narration: "Multiply base by height, then take half. That is the triangle area rule.", scene: "area-formula", check: ["Area equals…", "Half of base times height", "Base plus height", "Height only", "a"] },
      { title: "Match the height", caption: "The height must be the altitude to the chosen base.", narration: "A slanted side is the wrong height unless it is perpendicular to the base.", scene: "altitude" },
      { title: "Worked numbers", caption: "Base 8, height 5: area is 20.", narration: "8 times 5 is 40. Half of 40 is 20.", scene: "area-formula", check: ["Base 8, height 5. Area?", "20", "40", "13", "a"] },
      { title: "Check the half", caption: "If you forget half, the answer is the rectangle.", narration: "A triangle answer should be smaller than base times height.", scene: "half-rect" },
    ],
    explorer: [
      { title: "Outside height", caption: "If the altitude falls outside, still use that height.", narration: "The height is the perpendicular length, even when the altitude lands outside.", scene: "altitude-out" },
      { title: "Same area", caption: "Same base and same height give the same area.", narration: "Different looking triangles can have equal area if base and height match.", scene: "area-formula", check: ["Same base and height means…", "Same area", "Different area always", "No area", "a"] },
      { title: "Find a missing height", caption: "If area is 12 and base is 6, height is 4.", narration: "Twice the area is 24. 24 divided by 6 is 4.", scene: "area-formula", check: ["Area 12, base 6. Height?", "4", "2", "12", "a"] },
      { title: "Show the steps", caption: "Multiply, then halve, then name square units.", narration: "A clear solution shows base, height, the product, and half.", scene: "area-formula" },
    ],
    quiz: {
      sprout: [
        q("ah-sq1", "area-height", "Base 4, height 2. Base times height is…", ["8", "6", "2"], "a", "4 times 2 is 8.", "area-formula", 1),
        q("ah-sq2", "area-height", "Half of 8 is…", ["4", "8", "16"], "a", "The triangle area is 4.", "area-formula", 1),
        q("ah-sq3", "area-height", "We take half because…", ["The triangle is half the rectangle", "Triangles have no area", "Height is a color"], "a", "Two triangles fill the rectangle.", "half-rect", 2),
        q("ah-sq4", "area-height", "Area is written in…", ["Square units", "Corners only", "Names"], "a", "Covering uses square units.", "area-grid", 1),
        q("ah-sq5", "area-height", "The height must match…", ["The chosen base", "A random side", "The title"], "a", "Use the altitude to that base.", "altitude", 2),
      ],
      grower: [
        q("ah-gq1", "area-height", "Base 6, height 4. Area?", ["12", "24", "10"], "a", "Half of 24 is 12.", "area-formula", 2),
        q("ah-gq2", "area-height", "Base 10, height 3. Area?", ["15", "30", "13"], "a", "Half of 30 is 15.", "area-formula", 2),
        q("ah-gq3", "area-height", "Forgetting to take half gives…", ["The rectangle's area", "Zero", "The number of corners"], "a", "Base times height is the rectangle.", "half-rect", 2),
        q("ah-gq4", "area-height", "A slanted side is the height only if…", ["It is perpendicular to the base", "It is the longest side", "It is any slanted side"], "a", "Height is the altitude.", "altitude", 3),
        q("ah-gq5", "area-height", "Base 5, height 5. Area?", ["12.5", "25", "10"], "a", "Half of 25 is 12.5.", "area-formula", 3),
      ],
      explorer: [
        q("ah-eq1", "area-height", "Area 18, base 6. Height?", ["6", "3", "18"], "a", "Twice 18 is 36. 36 divided by 6 is 6.", "area-formula", 3),
        q("ah-eq2", "area-height", "The altitude falls outside. The height is…", ["Still the perpendicular length", "Zero", "The slanted side"], "a", "Use the altitude length even outside.", "altitude-out", 3),
        q("ah-eq3", "area-height", "Base 9, height 4. Area?", ["18", "36", "13"], "a", "Half of 36 is 18.", "area-formula", 2),
        q("ah-eq4", "area-height", "Two triangles, base 7 and height 4. Areas are…", ["Both 14", "7 and 4", "28 and 14"], "a", "Same base and height, same area 14.", "area-formula", 3),
        q("ah-eq5", "area-height", "Area 20, height 5. Base?", ["8", "4", "20"], "a", "Twice 20 is 40. 40 divided by 5 is 8.", "area-formula", 3),
      ],
    },
    challenge: [
      q("ah-ch1", "area-height", "Area 30, base 12. Height?", ["5", "6", "18"], "a", "Twice 30 is 60. 60 divided by 12 is 5.", "area-formula", 3),
      q("ah-ch2", "area-height", "Base 8, height 8. Area?", ["32", "64", "16"], "a", "Half of 64 is 32.", "area-formula", 3),
    ],
    warmup: [
      q("ah-w1", "altitude", "Height is the length of…", ["The altitude", "A color", "A name"], "a", "The formula uses that height.", "altitude", 1),
      q("ah-w2", "area", "A triangle is half of…", ["The matching rectangle", "A circle", "A corner"], "a", "That is why we take half.", "half-rect", 1),
    ],
  }),
  pack({
    id: "side-bisector",
    title: "Side bisector",
    idea: "A midpoint cuts a side into two equal lengths.",
    skill: "side-bisector",
    skillLabel: "Find a midpoint and a median",
    scene: "midpoint",
    placement: [
      q("sb-p1", "side-bisector", "A midpoint is…", ["The middle point of a side", "A corner's color", "An open gap"], "a", "The midpoint splits a side into two equal parts.", "midpoint", 1),
      q("sb-p2", "side-bisector", "A side is 8 cm. Each half is…", ["4 cm", "8 cm", "2 cm"], "a", "Half of 8 is 4.", "midpoint", 1),
      q("sb-p3", "side-bisector", "A median joins a vertex to…", ["The midpoint of the opposite side", "A random color", "Another triangle"], "a", "The median goes to the midpoint.", "midpoint", 2),
      q("sb-p4", "side-bisector", "The two parts made by the midpoint are…", ["Equal", "Always different", "Circles"], "a", "Bisect means cut into two equal parts.", "midpoint", 2),
    ],
    sprout: [
      { title: "Find the middle", caption: "The midpoint sits halfway along a side.", narration: "Fold a paper side so the ends meet. The crease marks the middle.", scene: "midpoint", check: ["The midpoint is…", "Halfway along the side", "At a random end", "Outside the page", "a"] },
      { title: "Two equal pieces", caption: "Each piece is half the side.", narration: "If the side is 6, each piece is 3.", scene: "midpoint" },
      { title: "A median", caption: "A median joins a corner to the opposite midpoint.", narration: "Pick a corner. Draw to the middle of the opposite side. That segment is a median.", scene: "midpoint", check: ["A median ends at…", "A midpoint", "A color", "A gap", "a"] },
      { title: "Three medians", caption: "A triangle can have three medians.", narration: "Each corner can send a median to the opposite side.", scene: "midpoint" },
    ],
    grower: [
      { title: "Bisect means half", caption: "To bisect a side is to cut it into two equal lengths.", narration: "Measure both pieces. If they match, the point is the midpoint.", scene: "midpoint" },
      { title: "Draw the median", caption: "Vertex to midpoint.", narration: "The median is a segment inside the triangle from a vertex to the opposite midpoint.", scene: "midpoint", check: ["A median joins…", "A vertex to the opposite midpoint", "Two colors", "Two circles", "a"] },
      { title: "Equal lengths", caption: "The midpoint makes two equal halves.", narration: "A side of 10 has midpoint halves of 5 and 5.", scene: "midpoint", check: ["Side 10. Each half?", "5", "10", "2", "a"] },
      { title: "Not every middle-looking point", caption: "Check that both pieces match.", narration: "A point can look central and still be off. Compare the two lengths.", scene: "midpoint" },
    ],
    explorer: [
      { title: "Equal areas", caption: "A median splits a triangle into two triangles of equal area.", narration: "The two small bases are equal, and the height is the same, so the areas match.", scene: "midpoint", check: ["A median splits the area into…", "Two equal areas", "Two unequal colors", "Three circles", "a"] },
      { title: "Why the areas match", caption: "Equal bases and the same height give equal areas.", narration: "Use the area idea: half of base times height, with equal bases.", scene: "area-formula" },
      { title: "Three medians meet", caption: "The three medians meet at one point.", narration: "Draw all three. They cross at a single point inside the triangle.", scene: "midpoint" },
      { title: "Name what you cut", caption: "A side bisector cuts a side. It is not yet an angle bisector.", narration: "Today we cut a side in half. Cutting an angle in half is a different lesson.", scene: "midpoint" },
    ],
    quiz: {
      sprout: [
        q("sb-sq1", "side-bisector", "The midpoint is…", ["Halfway along a side", "A corner color", "Outside always"], "a", "It is the middle point.", "midpoint", 1),
        q("sb-sq2", "side-bisector", "Side 6. Each half is…", ["3", "6", "1"], "a", "Half of 6 is 3.", "midpoint", 1),
        q("sb-sq3", "side-bisector", "A median goes to…", ["The opposite midpoint", "A circle", "A name"], "a", "Vertex to midpoint.", "midpoint", 2),
        q("sb-sq4", "side-bisector", "The two halves are…", ["Equal", "Never equal", "Curved"], "a", "Equal lengths.", "midpoint", 1),
        q("sb-sq5", "side-bisector", "How many sides can have a midpoint?", ["3", "1", "0"], "a", "Each side has a middle.", "midpoint", 2),
      ],
      grower: [
        q("sb-gq1", "side-bisector", "Bisect a side means…", ["Cut it into two equal lengths", "Color it", "Erase it"], "a", "Two equal pieces.", "midpoint", 1),
        q("sb-gq2", "side-bisector", "Side 12. Midpoint halves are…", ["6 and 6", "12 and 0", "4 and 8"], "a", "Equal halves of 6.", "midpoint", 2),
        q("sb-gq3", "side-bisector", "A median starts at…", ["A vertex", "A color", "A title"], "a", "It starts at a corner.", "midpoint", 1),
        q("sb-gq4", "side-bisector", "If the pieces are 4 and 5, the point is…", ["Not the midpoint", "The midpoint", "A circle"], "a", "Midpoint pieces must match.", "midpoint", 2),
        q("sb-gq5", "side-bisector", "A triangle has how many medians?", ["3", "1", "6"], "a", "One from each vertex.", "midpoint", 2),
      ],
      explorer: [
        q("sb-eq1", "side-bisector", "A median divides the area into…", ["Two equal areas", "Two unequal colors", "No area"], "a", "Equal bases and the same height.", "midpoint", 3),
        q("sb-eq2", "side-bisector", "Why are those areas equal?", ["Equal bases and the same height", "The colors match", "The names match"], "a", "Area depends on base and height.", "area-formula", 3),
        q("sb-eq3", "side-bisector", "The three medians…", ["Meet at one point", "Never meet", "Make a circle"], "a", "They cross at one interior point.", "midpoint", 2),
        q("sb-eq4", "side-bisector", "Cutting a side in half is…", ["Different from cutting an angle in half", "The same as an angle", "A color change"], "a", "Side and angle are different cuts.", "midpoint", 2),
        q("sb-eq5", "side-bisector", "Side 9. Each half is…", ["4.5", "9", "3"], "a", "Half of 9 is 4.5.", "midpoint", 2),
      ],
    },
    challenge: [
      q("sb-ch1", "side-bisector", "A median splits area 20 into two triangles. Each has area…", ["10", "20", "5"], "a", "Equal areas, so each is 10.", "midpoint", 3),
      q("sb-ch2", "side-bisector", "Pieces 7 and 7. The dividing point is…", ["The midpoint", "Off center", "A vertex"], "a", "Equal pieces mark the midpoint.", "midpoint", 2),
    ],
    warmup: [
      q("sb-w1", "area-height", "Same base and height means…", ["Same area", "Same color", "No area"], "a", "This helps explain equal areas.", "area-formula", 1),
      q("sb-w2", "sides", "A side is…", ["A straight edge", "A color", "A name"], "a", "We cut a side in half.", "count", 1),
    ],
  }),
  pack({
    id: "angle-bisector",
    title: "Angle bisector",
    idea: "An angle bisector cuts an angle into two equal angles.",
    skill: "angle-bisector",
    skillLabel: "Cut an angle into two equal angles",
    scene: "angle-bisector",
    placement: [
      q("ab-p1", "angle-bisector", "An angle bisector…", ["Cuts an angle into two equal angles", "Cuts a side into colors", "Erases a corner"], "a", "The two smaller angles match.", "angle-bisector", 1),
      q("ab-p2", "angle-bisector", "If both small angles match, the ray is…", ["The angle bisector", "A curved side", "A midpoint only"], "a", "Equal angles mean it bisects.", "angle-bisector", 1),
      q("ab-p3", "angle-bisector", "A side bisector and an angle bisector are…", ["Different cuts", "The same cut", "Both colors"], "a", "One cuts a side. One cuts an angle.", "angle-bisector", 2),
      q("ab-p4", "angle-bisector", "In an isosceles triangle, the bisector of the top angle…", ["Meets the midpoint of the base", "Misses the base", "Makes a circle"], "a", "The equal sides make that bisector land on the midpoint.", "angle-bisector", 3),
    ],
    sprout: [
      { title: "Cut the corner", caption: "An angle bisector splits a corner into two equal openings.", narration: "Fold the two sides of a corner together. The crease cuts the angle in half.", scene: "angle-bisector", check: ["The two small angles are…", "Equal", "Always different", "Missing", "a"] },
      { title: "A ray from the corner", caption: "The bisector starts at the vertex.", narration: "It begins at the corner and goes into the triangle.", scene: "angle-bisector" },
      { title: "Check by matching", caption: "If the two openings match, the cut is fair.", narration: "Compare the two small angles. Matching openings mean the angle is bisected.", scene: "angle-bisector" },
      { title: "Not the midpoint yet", caption: "Today we cut an angle, not a side.", narration: "A midpoint cuts a side. An angle bisector cuts a corner.", scene: "midpoint" },
    ],
    grower: [
      { title: "Equal angles", caption: "Bisect means the two angles are equal.", narration: "One large angle becomes two equal smaller angles.", scene: "angle-bisector", check: ["Bisecting an angle makes…", "Two equal angles", "Two colors", "A circle", "a"] },
      { title: "From the vertex", caption: "Start at the corner being cut.", narration: "The ray leaves that vertex and meets the opposite side.", scene: "angle-bisector" },
      { title: "Three angle bisectors", caption: "Each angle can be bisected.", narration: "A triangle has three angles, so it can have three angle bisectors.", scene: "angle-bisector" },
      { title: "Compare with a side cut", caption: "Side bisector and angle bisector answer different questions.", narration: "Ask first: are we cutting a length, or cutting an opening?", scene: "midpoint", check: ["Cutting an opening means…", "An angle bisector", "Only a midpoint", "A color", "a"] },
    ],
    explorer: [
      { title: "Isosceles landing", caption: "The top angle bisector of an isosceles triangle hits the base midpoint.", narration: "The two equal sides make the two halves match, so the bisector also splits the base evenly.", scene: "angle-bisector", check: ["In an isosceles triangle, the top angle bisector meets the base at…", "The midpoint", "A random end", "Outside always", "a"] },
      { title: "Also a median there", caption: "In that special triangle, the same segment is a median and an angle bisector.", narration: "That happens because the two sides match. It is not true for every triangle.", scene: "angle-bisector" },
      { title: "Check both angles", caption: "Do not trust a line just because it looks central.", narration: "Compare the two angles. Equal angles are the proof that it bisects.", scene: "angle-bisector" },
      { title: "Say which cut", caption: "Name whether you cut a side or an angle.", narration: "Clear language keeps the two bisectors apart.", scene: "angle-bisector" },
    ],
    quiz: {
      sprout: [
        q("ab-sq1", "angle-bisector", "An angle bisector cuts…", ["An angle into two equal angles", "A color in half", "A name in half"], "a", "The openings match.", "angle-bisector", 1),
        q("ab-sq2", "angle-bisector", "It starts at…", ["The vertex", "A color", "A title"], "a", "It leaves the corner.", "angle-bisector", 1),
        q("ab-sq3", "angle-bisector", "The two small angles should…", ["Match", "Always differ", "Disappear"], "a", "Equal angles.", "angle-bisector", 1),
        q("ab-sq4", "angle-bisector", "A midpoint cuts…", ["A side", "Only a color", "A name"], "a", "That is a different cut.", "midpoint", 2),
        q("ab-sq5", "angle-bisector", "Folding a corner can show…", ["The angle bisector", "A circle", "A gap"], "a", "The crease splits the angle.", "angle-bisector", 2),
      ],
      grower: [
        q("ab-gq1", "angle-bisector", "Two equal smaller angles mean…", ["The angle was bisected", "The side was colored", "The triangle opened"], "a", "Equal angles.", "angle-bisector", 1),
        q("ab-gq2", "angle-bisector", "A triangle can have how many angle bisectors?", ["3", "1", "0"], "a", "One for each angle.", "angle-bisector", 2),
        q("ab-gq3", "angle-bisector", "Cutting a length in half is…", ["A side cut", "An angle cut", "A color cut"], "a", "Lengths belong to sides.", "midpoint", 2),
        q("ab-gq4", "angle-bisector", "The bisector meets…", ["The opposite side", "A random title", "A circle only"], "a", "It crosses to the opposite side.", "angle-bisector", 2),
        q("ab-gq5", "angle-bisector", "If the small angles are different, the ray…", ["Does not bisect the angle", "Still bisects", "Is a midpoint"], "a", "Bisect needs equal angles.", "angle-bisector", 2),
      ],
      explorer: [
        q("ab-eq1", "angle-bisector", "Isosceles top-angle bisector meets the base at…", ["The midpoint", "An endpoint", "Outside always"], "a", "Equal sides make a midpoint landing.", "angle-bisector", 3),
        q("ab-eq2", "angle-bisector", "That same segment is also…", ["A median", "A circle", "A color"], "a", "It goes to the midpoint, so it is a median too.", "midpoint", 3),
        q("ab-eq3", "angle-bisector", "Is that true for every triangle?", ["No, the equal sides matter", "Yes, always", "Only for circles"], "a", "A scalene triangle need not send the angle bisector to the midpoint.", "angle-bisector", 3),
        q("ab-eq4", "angle-bisector", "The sure check is…", ["The two angles match", "The line looks pretty", "The title matches"], "a", "Equal angles decide it.", "angle-bisector", 2),
        q("ab-eq5", "angle-bisector", "Angle bisector and median are the same segment when…", ["The triangle is isosceles at that vertex", "The triangle is any shape", "There is no base"], "a", "Equal sides make them coincide.", "angle-bisector", 3),
      ],
    },
    challenge: [
      q("ab-ch1", "angle-bisector", "A ray makes two angles that do not match. It is…", ["Not the angle bisector", "Always the bisector", "A midpoint of a side"], "a", "The angles must be equal.", "angle-bisector", 2),
      q("ab-ch2", "angle-bisector", "Why can an isosceles triangle share a median and an angle bisector?", ["The two sides match, so the halves match", "All triangles do this", "Medians are colors"], "a", "Symmetry from the equal sides.", "angle-bisector", 3),
    ],
    warmup: [
      q("ab-w1", "side-bisector", "A midpoint cuts…", ["A side into equal lengths", "An angle into colors", "A circle"], "a", "Today we cut an angle instead.", "midpoint", 1),
      q("ab-w2", "angles", "An angle is…", ["An opening at a corner", "A side length", "A color"], "a", "The bisector splits that opening.", "angles", 1),
    ],
  }),
  pack({
    id: "pythagoras",
    title: "Pythagoras",
    idea: "In a right triangle, the squares on the two short sides match the square on the long side.",
    skill: "pythagoras",
    skillLabel: "Use Pythagoras on a right triangle",
    scene: "pythagoras",
    placement: [
      q("py-p1", "pythagoras", "Pythagoras is about…", ["Right triangles", "Circles only", "Any open path"], "a", "The rule is for right triangles.", "pythagoras", 1),
      q("py-p2", "pythagoras", "The longest side of a right triangle is…", ["Opposite the right angle", "Always the shortest", "A curve"], "a", "That side is the hypotenuse.", "pythagoras", 1),
      q("py-p3", "pythagoras", "For sides 3 and 4, the squares are 9 and 16. Together they make…", ["25", "7", "12"], "a", "9 + 16 = 25.", "pythagoras", 2),
      q("py-p4", "pythagoras", "If the long side squared is 25, the long side is…", ["5", "25", "12"], "a", "5 times 5 is 25.", "pythagoras", 3),
    ],
    sprout: [
      { title: "Find the right angle", caption: "Start with a right triangle.", narration: "Find the square corner. The side across from it is the longest side.", scene: "pythagoras", check: ["The longest side is across from…", "The right angle", "A color", "A title", "a"] },
      { title: "Squares on sides", caption: "Build a square on each side.", narration: "Each side can be the side of a square. The square's area is side times side.", scene: "pythagoras" },
      { title: "A famous triple", caption: "3, 4, and 5 make a right triangle.", narration: "The squares are 9, 16, and 25. And 9 + 16 = 25.", scene: "pythagoras", check: ["9 + 16 equals…", "25", "12", "7", "a"] },
      { title: "The long side", caption: "The long side is 5 because 5 × 5 = 25.", narration: "After adding the small squares, find the side whose square matches that sum.", scene: "pythagoras" },
    ],
    grower: [
      { title: "The rule", caption: "Short side squared plus short side squared equals long side squared.", narration: "For a right triangle, a² + b² = c², where c is the long side.", scene: "pythagoras", check: ["Which side is c?", "The side opposite the right angle", "The shortest side", "A curve", "a"] },
      { title: "Check 3-4-5", caption: "9 + 16 = 25.", narration: "If the numbers fit, the triangle can be a right triangle.", scene: "pythagoras" },
      { title: "Find the long side", caption: "Add the squares, then find the side.", narration: "Sides 6 and 8: 36 + 64 = 100, so the long side is 10.", scene: "pythagoras", check: ["36 + 64 = 100. Long side?", "10", "100", "14", "a"] },
      { title: "Only with a right angle", caption: "First check for the square corner.", narration: "If there is no right angle, this rule is not the tool.", scene: "right-angle" },
    ],
    explorer: [
      { title: "Test a triple", caption: "5, 12, 13: 25 + 144 = 169.", narration: "13 × 13 = 169, so 5-12-13 is a right triangle.", scene: "pythagoras", check: ["Does 5, 12, 13 fit Pythagoras?", "Yes, 25 + 144 = 169", "No, the sum is 17", "Only if it is equilateral", "a"] },
      { title: "Find a short side", caption: "Long side 13, one short side 5. The other is 12.", narration: "169 − 25 = 144, and 12 × 12 = 144.", scene: "pythagoras" },
      { title: "Why squares", caption: "The areas of the two smaller squares fill the large square.", narration: "Pythagoras is an area statement about the squares on the sides.", scene: "pythagoras" },
      { title: "Reject a non-right triangle", caption: "If the squares do not match, the triangle is not right-angled.", narration: "Sides 4, 5, 6: 16 + 25 = 41, and 6 × 6 = 36. 41 is not 36.", scene: "pythagoras", check: ["4, 5, 6: 16 + 25 = 41, and 36. Is it right-angled?", "No", "Yes", "Only if it is isosceles", "a"] },
    ],
    quiz: {
      sprout: [
        q("py-sq1", "pythagoras", "Pythagoras needs…", ["A right triangle", "A circle", "An open path"], "a", "Look for the square corner.", "pythagoras", 1),
        q("py-sq2", "pythagoras", "The long side is opposite…", ["The right angle", "A color", "A title"], "a", "That side is the hypotenuse.", "pythagoras", 1),
        q("py-sq3", "pythagoras", "3 × 3 is…", ["9", "6", "3"], "a", "The square on side 3 has area 9.", "pythagoras", 1),
        q("py-sq4", "pythagoras", "9 + 16 is…", ["25", "7", "19"], "a", "The large square has area 25.", "pythagoras", 2),
        q("py-sq5", "pythagoras", "The side for square 25 is…", ["5", "25", "10"], "a", "5 × 5 = 25.", "pythagoras", 2),
      ],
      grower: [
        q("py-gq1", "pythagoras", "a² + b² = c². c is…", ["The long side", "A short side", "An angle"], "a", "c is opposite the right angle.", "pythagoras", 2),
        q("py-gq2", "pythagoras", "Sides 6 and 8. 36 + 64 =…", ["100", "14", "48"], "a", "The long side squared is 100.", "pythagoras", 2),
        q("py-gq3", "pythagoras", "Long side for square 100 is…", ["10", "100", "20"], "a", "10 × 10 = 100.", "pythagoras", 2),
        q("py-gq4", "pythagoras", "Use the rule only after you find…", ["A right angle", "A color", "A name"], "a", "No right angle, no Pythagoras rule.", "right-angle", 2),
        q("py-gq5", "pythagoras", "3-4-5 works because…", ["9 + 16 = 25", "3 + 4 = 5", "The sides are equal"], "a", "The squares add up.", "pythagoras", 2),
      ],
      explorer: [
        q("py-eq1", "pythagoras", "5, 12, 13: 25 + 144 =…", ["169", "17", "60"], "a", "13 squared is 169.", "pythagoras", 2),
        q("py-eq2", "pythagoras", "Long side 13, short side 5. Other side?", ["12", "8", "18"], "a", "169 − 25 = 144, and 12 squared is 144.", "pythagoras", 3),
        q("py-eq3", "pythagoras", "4, 5, 6: 16 + 25 = 41, but 36. So…", ["It is not right-angled", "It is right-angled", "It is a circle"], "a", "The squares do not match.", "pythagoras", 3),
        q("py-eq4", "pythagoras", "Pythagoras compares…", ["Areas of squares on the sides", "Only the colors", "Only the names"], "a", "It is a statement about square areas.", "pythagoras", 2),
        q("py-eq5", "pythagoras", "9 and 12 as short sides. 81 + 144 = 225. Long side?", ["15", "21", "225"], "a", "15 × 15 = 225.", "pythagoras", 3),
      ],
    },
    challenge: [
      q("py-ch1", "pythagoras", "Short sides 7 and 24. 49 + 576 = 625. Long side?", ["25", "31", "625"], "a", "25 × 25 = 625.", "pythagoras", 3),
      q("py-ch2", "pythagoras", "Sides 8, 15, 17. 64 + 225 = 289, and 17 × 17 = 289. So…", ["It is a right triangle", "It is not a triangle", "It has no long side"], "a", "The squares match.", "pythagoras", 3),
    ],
    warmup: [
      q("py-w1", "angles", "A right angle is…", ["A square corner", "A curve", "A midpoint"], "a", "Pythagoras starts there.", "right-angle", 1),
      q("py-w2", "area", "A square with side 4 has area…", ["16", "8", "4"], "a", "Side times side.", "area-grid", 1),
    ],
  }),
];
