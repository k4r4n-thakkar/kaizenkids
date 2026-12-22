import { pack, q, type TopicPack } from "./topic-content";

export const LINES: TopicPack = pack({
  id: "lines",
  title: "Lines and segments",
  idea: "A line keeps going. A segment has two ends and a length.",
  skill: "lines",
  skillLabel: "Tell a line, a segment, and a ray apart",
  scene: "segment",
  placement: [
    q("ln-p1", "lines", "A segment has…", ["Two ends", "No ends", "A curve"], "a", "A segment starts at one point and stops at another.", "segment", 1),
    q("ln-p2", "lines", "A line…", ["Keeps going both ways", "Has exactly two ends", "Is always short"], "a", "A line has no ends. The arrows show that it continues.", "point-line", 1),
    q("ln-p3", "lines", "A curved path is…", ["Not a straight segment", "Always a line", "A corner"], "a", "A segment is straight. A curve bends.", "straight-curve", 2),
  ],
  sprout: [
      { title: "A point", caption: "A point is a tiny dot that marks a place.", narration: "Look closely. A point is just a place. It has no length. We mark it with a dot.", scene: "point", check: ["A point marks…", "A place", "A long side", "A curve", "a"] },
    { title: "A line keeps going", caption: "A line is straight and has no ends.", narration: "A line is straight. It does not stop. The arrows mean it keeps going both ways.", scene: "point-line" },
    { title: "A segment stops", caption: "A segment has two ends.", narration: "Put two points on a line. The straight piece between them is a segment. It has a start and a stop.", scene: "segment", check: ["How many ends does a segment have?", "2", "0", "1", "a"] },
    { title: "Straight or curved", caption: "A segment is straight. A curve bends.", narration: "Trace the path with your eyes. If it bends, it is not a segment. A segment stays straight.", scene: "straight-curve" },
  ],
  grower: [
    { title: "Name the piece", caption: "Two endpoints make one segment.", narration: "The dots at the ends are endpoints. The segment is the straight path between them.", scene: "segment", check: ["The dots at the ends of a segment are…", "Endpoints", "Curves", "Angles", "a"] },
    { title: "A ray", caption: "A ray has one end and keeps going the other way.", narration: "A ray starts at a point. One side stops. The other side keeps going, like a sunbeam.", scene: "ray" },
    { title: "Length", caption: "Only a segment has a length we can measure.", narration: "A line and a ray keep going, so they have no finished length. A segment has a length because both ends are fixed.", scene: "segment", check: ["Which one has a length?", "A segment", "A line", "A ray", "a"] },
    { title: "Three names", caption: "Line, segment, and ray are different.", narration: "Count the ends. No ends means a line. One end means a ray. Two ends means a segment.", scene: "ray" },
  ],
  explorer: [
    { title: "Part of a line", caption: "A segment is a piece of a line.", narration: "Imagine a line that never ends. Cut out the piece between two points. That piece is the segment.", scene: "point-line", check: ["A segment is…", "Part of a line", "A curve", "A circle", "a"] },
    { title: "Two points", caption: "Two points decide one straight segment.", narration: "There are many curves between two points. There is only one straight segment that joins them.", scene: "segment" },
    { title: "Side by side", caption: "Parallel lines stay the same distance apart.", narration: "Some lines run side by side and never meet. We call them parallel. Train tracks are a picture of this.", scene: "point-line", check: ["Parallel lines…", "Never meet", "Always cross", "Are always curves", "a"] },
    { title: "Say why", caption: "Name the ends before you name the path.", narration: "A strong answer says how many ends you see, then uses the name line, ray, or segment.", scene: "ray" },
  ],
  quiz: {
    sprout: [
      q("ln-sq1", "lines", "A point is…", ["A place", "A long stick", "A curve"], "a", "A point marks a place.", "point-line", 1),
      q("ln-sq2", "lines", "A line has…", ["No ends", "Two ends", "One corner"], "a", "A line keeps going.", "point-line", 1),
      q("ln-sq3", "lines", "A segment has…", ["Two ends", "No ends", "Only a curve"], "a", "Both ends are fixed.", "segment", 1),
      q("ln-sq4", "lines", "Which path is a segment?", ["A straight path with two ends", "A bending path", "A path with no ends"], "a", "Straight, with a start and a stop.", "straight-curve", 2),
    ],
    grower: [
      q("ln-gq1", "lines", "A ray has…", ["One end", "Two ends", "No direction"], "a", "It starts and then keeps going.", "ray", 1),
      q("ln-gq2", "lines", "Which one can we measure?", ["A segment", "A line", "A ray"], "a", "Only the segment has both ends.", "segment", 2),
      q("ln-gq3", "lines", "Endpoints are…", ["The ends of a segment", "The middle of a curve", "Arrows on a line"], "a", "Each segment has two endpoints.", "segment", 1),
      q("ln-gq4", "lines", "No ends, and it keeps going both ways. It is…", ["A line", "A segment", "A ray"], "a", "That is the picture of a line.", "point-line", 2),
    ],
    explorer: [
      q("ln-eq1", "lines", "Why is a segment part of a line?", ["It is the straight piece between two points", "It bends", "It has no ends"], "a", "The rest of the line continues past the endpoints.", "segment", 2),
      q("ln-eq2", "lines", "How many straight segments join two points?", ["One", "Two", "As many as you like"], "a", "The straight join is unique.", "segment", 3),
      q("ln-eq3", "lines", "Parallel lines…", ["Stay apart and never meet", "Always cross", "Are always segments"], "a", "The gap between them stays the same.", "point-line", 2),
      q("ln-eq4", "lines", "One end, then it continues. It is…", ["A ray", "A segment", "A point"], "a", "Count the ends: one end means a ray.", "ray", 2),
    ],
  },
  challenge: [
    q("ln-ch1", "lines", "A path bends and has two ends. It is…", ["Not a segment", "A line", "A ray"], "a", "A segment must be straight.", "straight-curve", 2),
    q("ln-ch2", "lines", "Why can we not give a line a length?", ["It has no ends", "It is always short", "It is curved"], "a", "Length needs a start and a stop.", "point-line", 3),
  ],
  warmup: [],
});

export const ANGLES: TopicPack = pack({
  id: "angles",
  title: "Angles",
  idea: "An angle is the opening where two straight sides meet.",
  skill: "angles",
  skillLabel: "Compare and name angles",
  scene: "angle-open",
  placement: [
    q("an-p1", "angles", "What is an angle?", ["The opening where two sides meet", "The color of a side", "A curved edge"], "a", "An angle is the opening at a corner.", "angle-open", 1),
    q("an-p2", "angles", "A square corner is called…", ["A right angle", "A curved angle", "No angle"], "a", "A square corner is a right angle.", "right-angle", 1),
    q("an-p3", "angles", "An angle smaller than a square corner is…", ["Acute", "Obtuse", "A full turn"], "a", "Smaller than a right angle is acute.", "angle-open", 2),
  ],
  sprout: [
    { title: "Sides meet", caption: "An angle is the opening between two sides.", narration: "Look where two straight sides meet. They open like a door. That opening is an angle. A wide door makes a big angle.", scene: "angle-open", check: ["What makes an angle bigger?", "A wider opening", "A brighter color", "Longer sides only", "a"] },
    { title: "The corner point", caption: "The meeting point is the vertex.", narration: "The two sides meet at one point. That point is the vertex. The angle lives at the vertex.", scene: "angle-open" },
    { title: "The square corner", caption: "A book corner is a right angle.", narration: "Hold a book corner on the opening. If they match, the angle is a right angle.", scene: "right-angle", check: ["A book corner shows…", "A right angle", "A curve", "A segment only", "a"] },
    { title: "Smaller and larger", caption: "Smaller than a square corner is acute. Larger is obtuse.", narration: "If the opening is smaller than the book corner, we call it acute. If it is larger, we call it obtuse.", scene: "angle-open" },
  ],
  grower: [
    { title: "Name the opening", caption: "Acute is smaller than a right angle. Obtuse is larger.", narration: "Compare the opening with a book corner. Smaller is acute. The same is right. Larger is obtuse.", scene: "angle-open", check: ["An opening larger than a book corner is…", "Obtuse", "Acute", "A side", "a"] },
    { title: "Long sides, same angle", caption: "Longer sides do not make a bigger angle.", narration: "You can draw the sides longer. If the opening stays the same, the angle stays the same.", scene: "angle-open" },
    { title: "A straight angle", caption: "A straight line makes a straight angle.", narration: "When the two sides make one straight line, the opening is a straight angle. It is wider than an obtuse angle.", scene: "point-line", check: ["A straight angle looks like…", "A straight line", "A tiny crack", "A circle", "a"] },
    { title: "Use the names", caption: "Compare first. Name the angle after.", narration: "When a question shows a corner, compare it with a book corner before you choose acute, right, or obtuse.", scene: "right-angle" },
  ],
  explorer: [
    { title: "Measure by comparing", caption: "A square corner is enough to sort the angle.", narration: "You do not need a protractor yet. Compare with a square corner, then name what you see.", scene: "angle-open" },
    { title: "Rays make the angle", caption: "Two rays from one point make an angle.", narration: "Each side of the angle can be a ray. They share the vertex and open away from it.", scene: "ray", check: ["Two rays from one point can make…", "An angle", "A circle", "A segment only", "a"] },
    { title: "Wider is not longer", caption: "Angle size is the opening, not the side length.", narration: "A small drawing can have a wide angle. A large drawing can have a narrow angle. Look at the opening.", scene: "angle-open", check: ["To compare angles, look at…", "The opening", "Which side is longer", "The color", "a"] },
    { title: "Explain the name", caption: "Say what you compared it with.", narration: "A strong answer names the angle and says whether it matched, beat, or fell short of a square corner.", scene: "right-angle" },
  ],
  quiz: {
    sprout: [
      q("an-sq1", "angles", "An angle is…", ["The opening between two sides", "A curved side", "The middle of a side"], "a", "The opening at a corner is the angle.", "angle-open", 1),
      q("an-sq2", "angles", "A book corner shows…", ["A right angle", "An acute angle only", "No angle"], "a", "A book corner is a right angle.", "right-angle", 1),
      q("an-sq3", "angles", "The point where the sides meet is…", ["The vertex", "A curve", "A circle"], "a", "The vertex is the meeting point.", "angle-open", 1),
      q("an-sq4", "angles", "A small opening is…", ["Acute", "Obtuse", "A side"], "a", "Smaller than a square corner is acute.", "angle-open", 2),
    ],
    grower: [
      q("an-gq1", "angles", "Which angle matches a book corner?", ["Right", "Acute", "Obtuse"], "a", "A matching square corner is a right angle.", "right-angle", 1),
      q("an-gq2", "angles", "An obtuse angle is…", ["Larger than a right angle", "Smaller than a right angle", "Exactly a right angle"], "a", "Obtuse means larger than a square corner.", "angle-open", 2),
      q("an-gq3", "angles", "Making the sides longer…", ["Does not change the angle", "Always doubles the angle", "Closes the angle"], "a", "The opening is what matters.", "angle-open", 2),
      q("an-gq4", "angles", "A straight angle looks like…", ["A straight line", "A sharp point", "A curve"], "a", "The sides form one straight line.", "point-line", 2),
    ],
    explorer: [
      q("an-eq1", "angles", "What should you compare an angle with first?", ["A square corner", "The longest side", "The color"], "a", "A square corner sorts acute, right, and obtuse.", "right-angle", 1),
      q("an-eq2", "angles", "Why can a small picture have a large angle?", ["Angle size is the opening", "Small pictures have no angles", "Only long sides count"], "a", "Side length does not set the angle.", "angle-open", 3),
      q("an-eq3", "angles", "Two rays that share a starting point form…", ["An angle", "A circle", "A segment with no opening"], "a", "The opening between the rays is the angle.", "ray", 2),
      q("an-eq4", "angles", "An angle wider than obtuse and flat is…", ["A straight angle", "An acute angle", "A point"], "a", "A straight angle is a straight line.", "point-line", 2),
    ],
  },
  challenge: [
    q("an-ch1", "angles", "Two angles have the same opening. One has longer sides. They are…", ["Equal angles", "Different because of the sides", "Not angles"], "a", "Equal openings mean equal angles.", "angle-open", 2),
    q("an-ch2", "angles", "Why is a square corner useful?", ["It sorts smaller, matching, and larger openings", "It measures a curve", "It names the color"], "a", "The book corner is the right-angle test.", "right-angle", 3),
  ],
  warmup: [
    q("an-w1", "lines", "A segment has…", ["Two ends", "No ends", "A bend"], "a", "Angles are built from straight sides.", "segment", 1),
    q("an-w2", "lines", "A straight path does not…", ["Bend", "Have ends if it is a segment", "Join two points"], "a", "Angle sides are straight.", "straight-curve", 1),
  ],
});

export const TRIANGLE_ANGLES: TopicPack = pack({
  id: "triangle-angles",
  title: "Angles in a triangle",
  idea: "A triangle has three angles, and together they make a straight line.",
  skill: "triangle-angles",
  skillLabel: "Read the angles inside a triangle",
  scene: "angle-sum",
  placement: [
    q("ta-p1", "triangle-angles", "How many angles does a triangle have?", ["3", "2", "4"], "a", "Three corners make three angles.", "angle-sum", 1),
    q("ta-p2", "triangle-angles", "A triangle with one square corner is…", ["A right triangle", "A circle", "Not a triangle"], "a", "One right angle makes a right triangle.", "right-angle", 1),
    q("ta-p3", "triangle-angles", "The three corners of a triangle together make…", ["A straight line", "A circle", "Four right angles"], "a", "The three corners fit into a straight line.", "angle-sum", 3),
  ],
  sprout: [
    { title: "Three corners", caption: "Every triangle has three angles.", narration: "A triangle has three corners, so it has three angles. Find each opening.", scene: "angle-sum", check: ["How many angles are in a triangle?", "3", "1", "4", "a"] },
    { title: "One square corner", caption: "A triangle can have a right angle.", narration: "Hold a book corner on a triangle corner. If they match, that triangle has a right angle.", scene: "right-angle" },
    { title: "The other corners", caption: "The other two corners are smaller.", narration: "In a right triangle, the other two openings are acute. They have less room.", scene: "right-angle", check: ["The other angles in a right triangle are…", "Acute", "Both right", "Both obtuse", "a"] },
    { title: "Look at each corner", caption: "Name each angle by comparing it.", narration: "Do not guess from the whole triangle. Check one corner at a time.", scene: "angles" },
  ],
  grower: [
    { title: "Corners fit together", caption: "The three angles make a straight line.", narration: "Trace the three corners and place them side by side. They make a straight line.", scene: "angle-sum", check: ["The three corners together make…", "A straight line", "A circle", "A square", "a"] },
    { title: "Only one right angle", caption: "A triangle cannot have two right angles.", narration: "Two square corners would use up the straight line. The third corner would have no room.", scene: "angle-sum" },
    { title: "Acute triangle", caption: "All three angles can be acute.", narration: "If every corner is smaller than a book corner, the triangle is acute.", scene: "angles", check: ["All angles smaller than a book corner means…", "An acute triangle", "A right triangle", "No triangle", "a"] },
    { title: "Use the names", caption: "Right, acute, or obtuse: compare each corner.", narration: "A right triangle has one right angle. An obtuse triangle has one obtuse angle.", scene: "right-angle" },
  ],
  explorer: [
    { title: "A straight angle", caption: "The three angles fill a straight angle exactly.", narration: "A straight line is a straight angle. The three corners of any triangle fill that straight angle.", scene: "angle-sum", check: ["Why only one right angle?", "The other corners still need room", "A triangle has four corners", "Every corner must be right", "a"] },
    { title: "Obtuse triangles", caption: "A triangle can have one obtuse angle.", narration: "If one corner is obtuse, the other two must be acute. There is not enough room for two obtuse corners.", scene: "angles" },
    { title: "The leftover corner", caption: "Two corners can tell you the third.", narration: "The three angles always fill the same straight line. What two corners leave behind is the third corner.", scene: "angle-sum", check: ["The third angle is…", "What the first two leave from a straight line", "Always right", "Always a curve", "a"] },
    { title: "Explain the fit", caption: "Say how you know, not only the name.", narration: "A strong answer names the angle and says what you compared it with.", scene: "angle-sum" },
  ],
  quiz: {
    sprout: [
      q("ta-sq1", "triangle-angles", "A triangle has how many angles?", ["3", "2", "5"], "a", "One angle at each corner.", "angle-sum", 1),
      q("ta-sq2", "triangle-angles", "A matching book corner on a triangle means…", ["A right angle", "No angle", "A curve"], "a", "That corner is a right angle.", "right-angle", 1),
      q("ta-sq3", "triangle-angles", "In a right triangle, the other angles are…", ["Acute", "Right", "Obtuse"], "a", "They are smaller than the square corner.", "right-angle", 2),
      q("ta-sq4", "triangle-angles", "Each triangle angle is…", ["An opening at a corner", "A side length", "A color"], "a", "Look at the opening.", "angles", 1),
    ],
    grower: [
      q("ta-gq1", "triangle-angles", "The three angles of a triangle together make…", ["A straight line", "A full circle", "Two squares"], "a", "They fit into a straight angle.", "angle-sum", 2),
      q("ta-gq2", "triangle-angles", "Can a triangle have two right angles?", ["No", "Yes, always", "Only if it is equilateral"], "a", "Two right angles leave no room for the third corner.", "angle-sum", 3),
      q("ta-gq3", "triangle-angles", "All three angles acute means…", ["An acute triangle", "A circle", "An obtuse triangle"], "a", "Every corner is smaller than a right angle.", "angles", 2),
      q("ta-gq4", "triangle-angles", "One right angle makes…", ["A right triangle", "A square", "An open path"], "a", "The square corner names the triangle.", "right-angle", 1),
    ],
    explorer: [
      q("ta-eq1", "triangle-angles", "One angle is obtuse. The other two must be…", ["Acute", "Obtuse", "Right"], "a", "There is room for only one obtuse angle.", "angles", 2),
      q("ta-eq2", "triangle-angles", "Why do the three angles make a straight line?", ["They fill a straight angle exactly", "Triangles have no corners", "Lines are always curved"], "a", "Placed together, the three corners form a straight angle.", "angle-sum", 3),
      q("ta-eq3", "triangle-angles", "How many obtuse angles can one triangle have?", ["At most one", "Two", "Three"], "a", "A second obtuse angle would not fit.", "angles", 2),
      q("ta-eq4", "triangle-angles", "Two angles are acute and one is right. The triangle is…", ["A right triangle", "An obtuse triangle", "Not a triangle"], "a", "One right angle makes a right triangle.", "right-angle", 2),
    ],
  },
  challenge: [
    q("ta-ch1", "triangle-angles", "A triangle has one obtuse angle. What must be true?", ["The other two angles are acute", "All three angles are obtuse", "It has four corners"], "a", "Only one corner can be obtuse.", "angles", 3),
    q("ta-ch2", "triangle-angles", "If two corners already make a right angle together, the third corner is…", ["Also a right angle, because the three make a straight line", "Obtuse", "Missing"], "a", "A straight line is two right angles. The leftover corner is a right angle.", "angle-sum", 3),
  ],
  warmup: [
    q("ta-w1", "corners", "How many corners does a triangle have?", ["3", "2", "5"], "a", "A triangle has 3 corners.", "count", 1),
    q("ta-w2", "angles", "A book corner is…", ["A right angle", "A curved side", "An open gap"], "a", "We compare triangle corners with that square corner.", "right-angle", 1),
  ],
});

export const SHAPE_TOPICS: TopicPack[] = [
  pack({
    id: "quadrilaterals",
    title: "Four-sided shapes",
    idea: "A quadrilateral is a closed shape with 4 straight sides.",
    skill: "quadrilaterals",
    skillLabel: "Sort squares, rectangles, and other four-sided shapes",
    scene: "quads",
    placement: [
      q("qd-p1", "quadrilaterals", "A quadrilateral has…", ["4 straight sides", "3 sides", "No corners"], "a", "Quad means four.", "quads", 1),
      q("qd-p2", "quadrilaterals", "A square has…", ["4 equal sides and 4 right angles", "3 sides", "A curved edge"], "a", "All sides match, and every corner is square.", "quads", 1),
      q("qd-p3", "quadrilaterals", "A rectangle has…", ["4 right angles", "No corners", "Only 3 sides"], "a", "Every corner of a rectangle is a right angle.", "quads", 2),
    ],
    sprout: [
      { title: "Four sides", caption: "A quadrilateral is closed and has 4 straight sides.", narration: "Count the straight sides. If the path closes and you count 4, the shape is a quadrilateral.", scene: "quads", check: ["How many sides does a quadrilateral have?", "4", "3", "0", "a"] },
      { title: "Square", caption: "A square has 4 equal sides and 4 square corners.", narration: "Check the sides. They all match. Check the corners. Each one matches a book corner.", scene: "quads" },
      { title: "Rectangle", caption: "A rectangle has 4 right angles.", narration: "A rectangle can be longer than it is tall. The corners are still square. Opposite sides match.", scene: "quads", check: ["Every corner of a rectangle is…", "A right angle", "A curve", "Acute only", "a"] },
      { title: "Not this shape", caption: "A triangle and a circle are not quadrilaterals.", narration: "A triangle has 3 sides. A circle has no straight sides. Neither one is a quadrilateral.", scene: "shapes" },
    ],
    grower: [
      { title: "Opposite sides", caption: "In a rectangle, opposite sides are equal.", narration: "The two long sides match. The two short sides match. The corners stay square.", scene: "quads", check: ["Opposite sides of a rectangle are…", "Equal", "Always curved", "Missing", "a"] },
      { title: "A square is special", caption: "Every square is a rectangle.", narration: "A square has 4 right angles, so it is a rectangle. It is a special rectangle whose sides are all equal.", scene: "quads" },
      { title: "Rhombus", caption: "A rhombus has 4 equal sides.", narration: "A rhombus looks like a pushed square. The sides still match. The corners do not have to be square.", scene: "quads", check: ["A rhombus has…", "4 equal sides", "3 sides", "No sides", "a"] },
      { title: "Trapezoid", caption: "A trapezoid has one pair of parallel sides.", narration: "Look for sides that never meet, even if you extend them. A trapezoid has exactly one such pair.", scene: "quads" },
    ],
    explorer: [
      { title: "Parallelogram", caption: "Opposite sides of a parallelogram are parallel.", narration: "Both pairs of opposite sides run side by side. A rectangle is a special parallelogram with square corners.", scene: "quads", check: ["A parallelogram has…", "Two pairs of parallel sides", "No straight sides", "Only one side", "a"] },
      { title: "Sort by checking", caption: "Check sides first, then corners.", narration: "Equal sides alone do not make a square. The corners must be right angles too.", scene: "quads" },
      { title: "Pushed square", caption: "A rhombus can fail the square-corner test.", narration: "If you push a square sideways, the sides can stay equal while the corners stop being right angles.", scene: "quads", check: ["Equal sides alone make…", "A rhombus, not always a square", "Always a square", "A circle", "a"] },
      { title: "Say the test", caption: "Name the sides and the corners.", narration: "A strong answer says how many sides you counted, whether sides match, and whether corners are square.", scene: "quads" },
    ],
    quiz: {
      sprout: [
        q("qd-sq1", "quadrilaterals", "A closed shape with 4 straight sides is…", ["A quadrilateral", "A triangle", "A circle"], "a", "Four straight sides, closed.", "quads", 1),
        q("qd-sq2", "quadrilaterals", "A square has sides that are…", ["All equal", "All different", "Curved"], "a", "Four matching sides.", "quads", 1),
        q("qd-sq3", "quadrilaterals", "A rectangle has…", ["4 right angles", "3 corners", "No corners"], "a", "Each corner is square.", "quads", 1),
        q("qd-sq4", "quadrilaterals", "A circle is a quadrilateral.", ["No", "Yes", "Only if it is red"], "a", "A circle has no straight sides.", "circle-parts", 2),
      ],
      grower: [
        q("qd-gq1", "quadrilaterals", "Every square is also…", ["A rectangle", "A triangle", "A circle"], "a", "It has 4 right angles.", "quads", 2),
        q("qd-gq2", "quadrilaterals", "A rhombus has…", ["4 equal sides", "Only 2 sides", "A curved edge"], "a", "All four sides match.", "quads", 2),
        q("qd-gq3", "quadrilaterals", "A trapezoid has…", ["One pair of parallel sides", "No parallel sides ever", "3 sides"], "a", "Exactly one pair stays side by side.", "quads", 2),
        q("qd-gq4", "quadrilaterals", "Opposite sides of a rectangle are…", ["Equal", "Always different", "Curved"], "a", "The facing sides match.", "quads", 1),
      ],
      explorer: [
        q("qd-eq1", "quadrilaterals", "A parallelogram has…", ["Two pairs of parallel sides", "One curved side", "3 corners"], "a", "Both pairs of opposite sides are parallel.", "quads", 2),
        q("qd-eq2", "quadrilaterals", "Why is a pushed rhombus not always a square?", ["The corners may not be right angles", "It has 3 sides", "Its sides are curved"], "a", "A square needs equal sides and right angles.", "quads", 3),
        q("qd-eq3", "quadrilaterals", "A rectangle is a special…", ["Parallelogram", "Triangle", "Circle"], "a", "Its opposite sides are parallel, and its corners are square.", "quads", 2),
        q("qd-eq4", "quadrilaterals", "To name a four-sided shape, check…", ["Sides and corners", "Only the color", "Only the name"], "a", "Looking closely means checking both.", "quads", 2),
      ],
    },
    challenge: [
      q("qd-ch1", "quadrilaterals", "A shape has 4 equal sides and 4 right angles. It is…", ["A square", "Only a trapezoid", "A circle"], "a", "Those two tests make a square.", "quads", 2),
      q("qd-ch2", "quadrilaterals", "Why can a square be called a rectangle?", ["It has 4 right angles", "It has 3 sides", "It is round"], "a", "A rectangle is defined by its right angles. Equal sides make it a square as well.", "quads", 3),
    ],
    warmup: [
      q("qd-w1", "triangle-angles", "A triangle has how many angles?", ["3", "4", "1"], "a", "Now we look at shapes with 4 corners.", "angle-sum", 1),
      q("qd-w2", "sides", "A triangle has how many sides?", ["3", "4", "6"], "a", "A four-sided shape has one more side.", "count", 1),
    ],
  }),
  pack({
    id: "circles",
    title: "Circles",
    idea: "A circle is round. Every point on it is the same distance from the center.",
    skill: "circles",
    skillLabel: "Find the center, radius, and diameter",
    scene: "circle-parts",
    placement: [
      q("ci-p1", "circles", "A circle has…", ["No straight sides", "4 corners", "3 sides"], "a", "A circle is round.", "circle-parts", 1),
      q("ci-p2", "circles", "The middle of a circle is…", ["The center", "A corner", "A side"], "a", "The center is the middle point.", "circle-parts", 1),
      q("ci-p3", "circles", "A radius goes from…", ["The center to the circle", "Corner to corner only", "Outside forever"], "a", "The radius is the distance from the center to the edge.", "circle-parts", 2),
    ],
    sprout: [
      { title: "Round", caption: "A circle has no straight sides and no corners.", narration: "Trace a circle with your finger. The path never turns a sharp corner. It stays round.", scene: "circle-parts", check: ["A circle has how many corners?", "0", "3", "4", "a"] },
      { title: "The center", caption: "The center is the middle point.", narration: "The center sits in the middle. It is not on the edge.", scene: "circle-parts" },
      { title: "Same distance", caption: "Every edge point is equally far from the center.", narration: "Walk from the center to the edge in any direction. The distance stays the same.", scene: "circle-parts", check: ["Points on a circle are…", "The same distance from the center", "Different distances on purpose", "Corners", "a"] },
      { title: "Not a polygon", caption: "A circle is not made of straight sides.", narration: "Triangles, squares, and hexagons have straight sides. A circle does not.", scene: "shapes" },
    ],
    grower: [
      { title: "Radius", caption: "A radius joins the center to the circle.", narration: "Draw a segment from the center to any point on the circle. That segment is a radius.", scene: "circle-parts", check: ["A radius starts at…", "The center", "A corner", "Outside the circle", "a"] },
      { title: "Many radii", caption: "Every radius of one circle has the same length.", narration: "Turn the radius like a clock hand. It still reaches the circle, and the length does not change.", scene: "circle-parts" },
      { title: "Diameter", caption: "A diameter crosses the circle through the center.", narration: "A diameter goes from one side to the other and passes through the center.", scene: "circle-parts", check: ["A diameter must pass through…", "The center", "A corner", "A point outside", "a"] },
      { title: "Two radii", caption: "A diameter is two radii in a straight line.", narration: "The center splits the diameter into two equal radii.", scene: "circle-parts" },
    ],
    explorer: [
      { title: "Why the distance matches", caption: "The radius is what makes the circle round.", narration: "If some edge points were farther from the center, the path would bulge. A circle keeps one radius.", scene: "circle-parts", check: ["If the distance from the center changed, the path would…", "Stop being a circle", "Become a square", "Gain corners", "a"] },
      { title: "Longest chord", caption: "The diameter is the longest segment across the circle.", narration: "A segment that joins two edge points is a chord. The chord through the center is the longest one.", scene: "circle-parts" },
      { title: "Compare", caption: "Diameter length is twice the radius.", narration: "Two equal radii make the diameter, so the diameter is twice as long as the radius.", scene: "circle-parts", check: ["If the radius is 3, the diameter is…", "6", "3", "9", "a"] },
      { title: "Say the parts", caption: "Center, radius, diameter: name each one.", narration: "A strong answer says where the segment starts and whether it passes through the center.", scene: "circle-parts" },
    ],
    quiz: {
      sprout: [
        q("ci-sq1", "circles", "A circle is…", ["Round", "A triangle", "A square"], "a", "It has no straight sides.", "circle-parts", 1),
        q("ci-sq2", "circles", "The center is…", ["The middle point", "A corner", "A straight side"], "a", "The center is inside, in the middle.", "circle-parts", 1),
        q("ci-sq3", "circles", "A circle has…", ["No corners", "4 corners", "3 corners"], "a", "The path never makes a corner.", "circle-parts", 1),
        q("ci-sq4", "circles", "A square is a circle.", ["No", "Yes", "Only when it spins"], "a", "A square has straight sides and corners.", "quads", 2),
      ],
      grower: [
        q("ci-gq1", "circles", "A radius goes from the center to…", ["The circle", "A point outside only", "Another circle's corner"], "a", "It stops on the circle.", "circle-parts", 1),
        q("ci-gq2", "circles", "Radii of the same circle are…", ["Equal", "Always different", "Curved"], "a", "Each radius is the same distance.", "circle-parts", 2),
        q("ci-gq3", "circles", "A diameter…", ["Passes through the center", "Stops at the center", "Is a corner"], "a", "It crosses the whole circle through the middle.", "circle-parts", 2),
        q("ci-gq4", "circles", "A diameter is made of…", ["Two radii", "Three corners", "A curve only"], "a", "The center splits it into two radii.", "circle-parts", 2),
      ],
      explorer: [
        q("ci-eq1", "circles", "Why is the circle round?", ["Every edge point is the same distance from the center", "It has equal corners", "Its sides are straight"], "a", "One radius keeps the path even.", "circle-parts", 3),
        q("ci-eq2", "circles", "Radius 4 means the diameter is…", ["8", "4", "2"], "a", "The diameter is twice the radius.", "circle-parts", 2),
        q("ci-eq3", "circles", "The longest chord is…", ["The diameter", "The radius", "A corner"], "a", "The chord through the center is longest.", "circle-parts", 3),
        q("ci-eq4", "circles", "A segment from the center that stops halfway to the edge is…", ["Not a radius", "A diameter", "The circle"], "a", "A radius reaches the circle.", "circle-parts", 2),
      ],
    },
    challenge: [
      q("ci-ch1", "circles", "Two diameters of one circle are…", ["Equal", "Always different", "Corners"], "a", "Each diameter is twice the same radius.", "circle-parts", 2),
      q("ci-ch2", "circles", "Why is a circle not a polygon?", ["It has no straight sides", "It has too many corners", "It has a center"], "a", "Polygons are closed shapes with straight sides.", "shapes", 3),
    ],
    warmup: [
      q("ci-w1", "quadrilaterals", "A square has how many sides?", ["4", "0", "3"], "a", "A circle has no straight sides.", "quads", 1),
      q("ci-w2", "quadrilaterals", "A rectangle has corners that are…", ["Right angles", "Round", "Missing"], "a", "A circle has no corners to check.", "quads", 1),
    ],
  }),
  pack({
    id: "polygons",
    title: "Polygons",
    idea: "A polygon is a closed shape with straight sides. The number of sides gives its name.",
    skill: "polygons",
    skillLabel: "Name a polygon by its sides",
    scene: "polygons",
    placement: [
      q("pg-p1", "polygons", "A polygon has…", ["Straight sides that close", "Only curves", "An open gap"], "a", "Straight sides, and the path closes.", "polygons", 1),
      q("pg-p2", "polygons", "A pentagon has…", ["5 sides", "3 sides", "8 sides"], "a", "Penta means five.", "polygons", 1),
      q("pg-p3", "polygons", "A hexagon has…", ["6 sides", "4 sides", "No sides"], "a", "Hex means six.", "polygons", 2),
    ],
    sprout: [
      { title: "Closed and straight", caption: "A polygon is closed, with straight sides.", narration: "Follow the path. If every side is straight and the path comes back to the start, the shape is a polygon.", scene: "polygons", check: ["A polygon's sides are…", "Straight", "Always curved", "Missing", "a"] },
      { title: "Count to name", caption: "The number of sides gives the name.", narration: "3 sides is a triangle. 4 sides is a quadrilateral. Keep counting, and the name changes.", scene: "polygons" },
      { title: "Five and six", caption: "A pentagon has 5 sides. A hexagon has 6.", narration: "Count carefully, one side at a time. Five is a pentagon. Six is a hexagon.", scene: "polygons", check: ["A shape with 5 straight sides is…", "A pentagon", "A triangle", "A circle", "a"] },
      { title: "Eight sides", caption: "An octagon has 8 sides.", narration: "A stop sign is an octagon. Count the sides: eight.", scene: "polygons" },
    ],
    grower: [
      { title: "Sides and corners", caption: "A polygon has as many corners as sides.", narration: "Each pair of sides meets at a corner. Five sides make five corners.", scene: "polygons", check: ["A hexagon has how many corners?", "6", "3", "8", "a"] },
      { title: "Circle stays out", caption: "A circle is not a polygon.", narration: "A polygon needs straight sides. A circle is round, so it is not a polygon.", scene: "circle-parts" },
      { title: "Open path", caption: "An open path is not a polygon.", narration: "If the sides do not close, the shape is not finished. A polygon must close.", scene: "not-triangle", check: ["An open path is…", "Not a polygon", "Always a hexagon", "A circle", "a"] },
      { title: "Name it", caption: "Count first. Then say the name.", narration: "Do not guess from how the shape looks at a glance. Count the sides.", scene: "polygons" },
    ],
    explorer: [
      { title: "Regular", caption: "A regular polygon has equal sides and equal angles.", narration: "A square is a regular quadrilateral. A stop sign is a regular octagon. Every side matches, and every corner matches.", scene: "polygons", check: ["A regular polygon has…", "Equal sides and equal angles", "Only curved sides", "One side", "a"] },
      { title: "Irregular", caption: "Sides can differ, and the shape is still a polygon.", narration: "A long rectangle is a polygon even though the sides are not all equal. It is irregular.", scene: "quads" },
      { title: "Triangle is first", caption: "Three is the smallest number of sides that can close.", narration: "Two straight sides cannot close a shape. Three is the first polygon.", scene: "count", check: ["The polygon with the fewest sides is…", "A triangle", "A circle", "A segment", "a"] },
      { title: "Explain the name", caption: "Say the side count and whether the path closes.", narration: "A strong answer counts the sides, checks that they are straight, and checks that the path closes.", scene: "polygons" },
    ],
    quiz: {
      sprout: [
        q("pg-sq1", "polygons", "A polygon is…", ["Closed, with straight sides", "Always a circle", "An open curve"], "a", "Straight and closed.", "polygons", 1),
        q("pg-sq2", "polygons", "A pentagon has…", ["5 sides", "4 sides", "6 sides"], "a", "Five sides.", "polygons", 1),
        q("pg-sq3", "polygons", "A hexagon has…", ["6 sides", "8 sides", "3 sides"], "a", "Six sides.", "polygons", 1),
        q("pg-sq4", "polygons", "An octagon has…", ["8 sides", "5 sides", "0 sides"], "a", "Eight sides.", "polygons", 2),
      ],
      grower: [
        q("pg-gq1", "polygons", "A pentagon has how many corners?", ["5", "4", "6"], "a", "Corners match the side count.", "polygons", 1),
        q("pg-gq2", "polygons", "A circle is a polygon.", ["No", "Yes", "Only if it is big"], "a", "A circle has no straight sides.", "circle-parts", 2),
        q("pg-gq3", "polygons", "Sides that do not close make…", ["Not a polygon", "A regular hexagon", "A circle"], "a", "A polygon must close.", "not-triangle", 2),
        q("pg-gq4", "polygons", "To name a polygon, first…", ["Count the sides", "Look at the color", "Guess"], "a", "The side count decides the name.", "polygons", 1),
      ],
      explorer: [
        q("pg-eq1", "polygons", "A regular polygon has…", ["Equal sides and equal angles", "Only one side", "No corners"], "a", "Both the sides and the angles match.", "polygons", 2),
        q("pg-eq2", "polygons", "A long rectangle is…", ["An irregular polygon", "Not a polygon", "A circle"], "a", "It is closed with straight sides, but the sides are not all equal.", "quads", 2),
        q("pg-eq3", "polygons", "Why is a triangle the first polygon?", ["Two straight sides cannot close", "Triangles are circles", "Three sides are curved"], "a", "Three is the smallest closing count.", "count", 3),
        q("pg-eq4", "polygons", "An octagon has how many corners?", ["8", "6", "5"], "a", "Eight sides meet at eight corners.", "polygons", 2),
      ],
    },
    challenge: [
      q("pg-ch1", "polygons", "A closed shape has 6 straight sides that are not all equal. It is…", ["An irregular hexagon", "A circle", "Not a polygon"], "a", "Six straight sides make a hexagon. Unequal sides make it irregular.", "polygons", 2),
      q("pg-ch2", "polygons", "Why must you check that the path closes?", ["An open chain of sides is not a polygon", "Open paths have more sides", "Closing changes the color"], "a", "A polygon is a closed shape.", "not-triangle", 3),
    ],
    warmup: [
      q("pg-w1", "circles", "A circle has…", ["No straight sides", "6 corners", "4 sides"], "a", "Polygons need straight sides.", "circle-parts", 1),
      q("pg-w2", "circles", "The center of a circle is…", ["The middle point", "A corner", "A side"], "a", "A polygon has corners instead of one center like this.", "circle-parts", 1),
    ],
  }),
];
