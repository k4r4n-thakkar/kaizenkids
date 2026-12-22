import { sql } from "./db";
import { buildLadder, getPack, type TopicProgress } from "./ladder";

export async function progressRows(learnerId: string): Promise<TopicProgress[]> {
  return sql<TopicProgress>(
    "select topic, level, placement_score, stars, mastery, sessions_completed from topic_progress where learner_id = $1",
    [learnerId],
  );
}

export async function assertTopicOpen(learnerId: string, topicId: string): Promise<string | null> {
  if (!getPack(topicId)) return "That topic is not on the path.";
  const ladder = buildLadder(await progressRows(learnerId));
  const topic = ladder.find((item) => item.id === topicId);
  if (!topic?.unlocked) return topic?.lockReason ?? "That topic is still locked.";
  return null;
}
