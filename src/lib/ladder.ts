import {
  CHALLENGE,
  LEVEL_COPY,
  PLACEMENT,
  QUIZZES,
  REELS,
  SKILL_LABELS,
  TOPIC,
  levelFromPlacement,
  placementScore,
  type Level,
  type Question,
  type Reel,
} from "./curriculum";

export type { Level };
import { ANGLES, LINES, SHAPE_TOPICS, TRIANGLE_ANGLES } from "./shape-content";
import { LATER_TOPICS, q, type TopicPack } from "./topic-content";

export const UNLOCK_MASTERY = 80;

export type TopicProgress = {
  topic: string;
  level: Level;
  placement_score: number | null;
  stars: number;
  mastery: number;
  sessions_completed: number;
};

export type LadderTopic = {
  id: string;
  title: string;
  idea: string;
  order: number;
  unlocked: boolean;
  lockReason: string | null;
  progress: TopicProgress | null;
};

const trianglePack: TopicPack = {
  id: TOPIC,
  title: "Triangle basics",
  idea: "A triangle is a closed shape with 3 straight sides.",
  skills: SKILL_LABELS,
  placement: PLACEMENT,
  reels: REELS,
  quizzes: QUIZZES,
  challenge: CHALLENGE,
  warmup: [
    q("tr-w1", "angles", "An angle is…", ["The opening where two sides meet", "A curved side", "A color"], "a", "A triangle is built from straight sides and angles.", "angle-open", 1),
    q("tr-w2", "angles", "A book corner is…", ["A right angle", "A curve", "A segment"], "a", "We will look for that corner on some triangles.", "right-angle", 1),
  ],
};

export const TOPIC_PACKS: TopicPack[] = [LINES, ANGLES, trianglePack, TRIANGLE_ANGLES, ...SHAPE_TOPICS, ...LATER_TOPICS];

export const FIRST_TOPIC = LINES.id;

export function getPack(topicId: string): TopicPack | undefined {
  return TOPIC_PACKS.find((topic) => topic.id === topicId);
}

export function skillLabel(skill: string): string {
  for (const pack of TOPIC_PACKS) {
    if (pack.skills[skill]) return pack.skills[skill];
  }
  return SKILL_LABELS[skill] ?? skill;
}

export function topicLevelFromScore(topicId: string, score: number, grade: number, maxScore: number): Level {
  if (topicId === TOPIC) return levelFromPlacement(score, grade);
  let level: Level = "grower";
  if (score <= Math.floor(maxScore * 0.4)) level = "sprout";
  else if (score >= Math.ceil(maxScore * 0.85)) level = "explorer";
  if (grade <= 2 && level === "explorer") level = "grower";
  if (grade >= 6 && level === "sprout" && score > 0) level = "grower";
  return level;
}

export function scorePlacement(topicId: string, answers: { questionId: string; choiceId: string }[]): number {
  if (topicId === TOPIC) return placementScore(answers);
  const pack = getPack(topicId);
  if (!pack) return 0;
  let score = 0;
  for (const answer of answers) {
    const question = pack.placement.find((item) => item.id === answer.questionId);
    if (question && question.answerId === answer.choiceId) score += question.difficulty;
  }
  return score;
}

export function questionsForTopic(topicId: string, level: Level, challenge: boolean): Question[] {
  const pack = getPack(topicId);
  if (!pack) return [];
  return challenge ? [...pack.quizzes[level], ...pack.challenge] : pack.quizzes[level];
}

export function reelsFor(topicId: string, level: Level): Reel[] {
  return getPack(topicId)?.reels[level] ?? [];
}

export function buildLadder(rows: TopicProgress[]): LadderTopic[] {
  const byTopic = new Map(rows.map((row) => [row.topic, row]));
  return TOPIC_PACKS.map((pack, index) => {
    const previous = index === 0 ? null : TOPIC_PACKS[index - 1];
    const previousProgress = previous ? byTopic.get(previous.id) : null;
    const alreadyStarted = Boolean(byTopic.get(pack.id));
    const unlocked =
      index === 0 ||
      alreadyStarted ||
      Boolean(previousProgress && previousProgress.sessions_completed >= 1 && previousProgress.mastery >= UNLOCK_MASTERY);
    const lockReason = unlocked
      ? null
      : `Reach ${UNLOCK_MASTERY}% on ${previous?.title ?? "the last topic"} to open this.`;
    return {
      id: pack.id,
      title: pack.title,
      idea: pack.idea,
      order: index + 1,
      unlocked,
      lockReason,
      progress: byTopic.get(pack.id) ?? null,
    };
  });
}

export function currentTopicId(ladder: LadderTopic[]): string {
  const open = ladder.find((topic) => topic.unlocked && (topic.progress?.mastery ?? 0) < UNLOCK_MASTERY);
  return open?.id ?? ladder.filter((topic) => topic.unlocked).at(-1)?.id ?? FIRST_TOPIC;
}

export { LEVEL_COPY };
