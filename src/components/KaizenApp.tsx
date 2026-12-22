"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { AVATARS, LEVEL_COPY, type Level, type Question, type Reel } from "@/lib/curriculum";
import { getPack, questionsForTopic, reelsFor, skillLabel, type LadderTopic } from "@/lib/ladder";
import { Mascot, TriangleScene } from "./TriangleScene";

type Learner = { id: string; name: string; avatar: string; grade: number };

type ProgressPayload = {
  learner: Learner;
  ladder: LadderTopic[];
  currentTopicId: string;
  stars: number;
  skills: { topic: string; skill: string; correct: number; attempts: number }[];
  sessions: {
    id: string;
    topic: string;
    level: string;
    quiz_score: number | null;
    quiz_total: number | null;
    outcome: string | null;
    finished_at: string | null;
  }[];
};

type Screen =
  | "boot"
  | "profiles"
  | "create"
  | "home"
  | "placement"
  | "warmup"
  | "lesson"
  | "quiz"
  | "results"
  | "progress";

type Graded = {
  questionId: string;
  correct: boolean;
  explain: string;
};

const AVATAR_EMOJI = Object.fromEntries(AVATARS.map((item) => [item.id, item.emoji]));

async function api<T>(url: string, init?: RequestInit): Promise<T> {
  const response = await fetch(url, {
    ...init,
    headers: { "content-type": "application/json", ...(init?.headers ?? {}) },
  });
  const data = (await response.json().catch(() => ({}))) as T & { error?: string };
  if (!response.ok) throw new Error(data.error || "Something went wrong. Try again.");
  return data;
}

export function KaizenApp() {
  const [screen, setScreen] = useState<Screen>("boot");
  const [error, setError] = useState("");
  const [learners, setLearners] = useState<Learner[]>([]);
  const [learner, setLearner] = useState<Learner | null>(null);
  const [progress, setProgress] = useState<ProgressPayload | null>(null);
  const [sessionLevel, setSessionLevel] = useState<Level>("grower");
  const [sound, setSound] = useState(true);
  const [sessionId, setSessionId] = useState<string | null>(null);
  const [reelIndex, setReelIndex] = useState(0);
  const [challenge, setChallenge] = useState(false);
  const [result, setResult] = useState<{
    score: number;
    total: number;
    percent: number;
    outcome: string;
    starsEarned: number;
    nextLevel: Level;
    weak: { skill: string; label: string }[];
    topicTitle: string;
    openedNext: boolean;
    graded: Graded[];
  } | null>(null);
  const [topicId, setTopicId] = useState("lines");
  const [account, setAccount] = useState<{ name: string; email: string; simulated: boolean } | null>(null);

  useEffect(() => {
    const saved = window.localStorage.getItem("kaizen-sound");
    if (saved === "off") setSound(false);
    Promise.all([
      api<{ learners: Learner[] }>("/api/learners"),
      api<{ name: string; email: string; simulated: boolean }>("/api/me"),
    ])
      .then(([learnerData, me]) => {
        setLearners(learnerData.learners);
        setAccount(me);
        setScreen("profiles");
      })
      .catch((err: Error) => {
        setError(err.message);
        setScreen("profiles");
      });
  }, []);

  function toggleSound() {
    setSound((value) => {
      const next = !value;
      window.localStorage.setItem("kaizen-sound", next ? "on" : "off");
      if (!next) window.speechSynthesis?.cancel();
      return next;
    });
  }

  async function refreshProgress(id: string) {
    const data = await api<ProgressPayload>(`/api/learners/${id}/progress`);
    setProgress(data);
    return data;
  }

  async function chooseLearner(next: Learner) {
    setError("");
    setLearner(next);
    try {
      await refreshProgress(next.id);
      setScreen("home");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not load progress.");
    }
  }

  const reels = reelsFor(topicId, sessionLevel);
  const pack = getPack(topicId);

  return (
    <div className="page">
      <div className="blob blob-a" />
      <div className="blob blob-b" />
      <div className="blob blob-c" />
      <main className={screen === "lesson" ? "shell lesson-open" : "shell"}>
        <header className="topbar">
          <div className="brand">
            <Mascot size={46} />
            <div>
              <strong>Kaizen Kids</strong>
              <span>One topic. Your pace.</span>
            </div>
          </div>
          <button className="ghost" onClick={toggleSound} type="button">
            {sound ? "Sound on" : "Sound off"}
          </button>
        </header>

        {error && <p className="banner">{error}</p>}

        {screen === "boot" && <p className="center-note">Opening your classroom…</p>}

        {screen === "profiles" && (
          <Profiles
            learners={learners}
            account={account}
            onPick={chooseLearner}
            onCreate={() => {
              setError("");
              setScreen("create");
            }}
          />
        )}

        {screen === "create" && (
          <CreateProfile
            onCancel={() => setScreen("profiles")}
            onCreated={async (created) => {
              setLearners((list) => [...list, created]);
              await chooseLearner(created);
            }}
            onError={setError}
          />
        )}

        {screen === "home" && learner && (
          <Home
            learner={learner}
            progress={progress}
            onSwitch={() => setScreen("profiles")}
            onProgress={() => setScreen("progress")}
            onStart={async (nextTopic) => {
              setError("");
              setChallenge(false);
              setResult(null);
              setTopicId(nextTopic);
              const topic = progress?.ladder.find((item) => item.id === nextTopic);
              if (!topic?.unlocked) {
                setError(topic?.lockReason ?? "That topic is still locked.");
                return;
              }
              if (!topic.progress?.level) {
                setScreen("placement");
                return;
              }
              setSessionLevel(topic.progress.level);
              try {
                const started = await api<{ sessionId: string }>(`/api/learners/${learner.id}/sessions`, {
                  method: "POST",
                  body: JSON.stringify({ level: topic.progress.level, topic: nextTopic }),
                });
                setSessionId(started.sessionId);
                setReelIndex(0);
                setScreen(getPack(nextTopic)?.warmup.length ? "warmup" : "lesson");
              } catch (err) {
                setError(err instanceof Error ? err.message : "Could not start the lesson.");
              }
            }}
          />
        )}

        {screen === "placement" && learner && (
          <QuestionFlow
            title="Quick check"
            subtitle="A few pictures first, so the lesson can meet you where you are."
            questions={pack?.placement ?? []}
            sound={sound}
            onDone={async (answers) => {
              const placed = await api<{ level: Level; score: number }>(`/api/learners/${learner.id}/placement`, {
                method: "POST",
                body: JSON.stringify({ answers, topic: topicId }),
              });
              setSessionLevel(placed.level);
              const started = await api<{ sessionId: string }>(`/api/learners/${learner.id}/sessions`, {
                method: "POST",
                body: JSON.stringify({ level: placed.level, topic: topicId }),
              });
              setSessionId(started.sessionId);
              await refreshProgress(learner.id);
              setReelIndex(0);
              setScreen(pack?.warmup.length ? "warmup" : "lesson");
            }}
          />
        )}

        {screen === "warmup" && learner && (
          <QuestionFlow
            title="Warm-up"
            subtitle="Two questions from the topic before this one, then today's lesson."
            questions={pack?.warmup ?? []}
            sound={sound}
            reveal
            doneLabel="Start the lesson"
            onDone={async () => {
              setScreen("lesson");
            }}
          />
        )}

        {screen === "lesson" && learner && (
          <Lesson
            learner={learner}
            topicId={topicId}
            level={sessionLevel}
            reels={reels}
            index={reelIndex}
            sound={sound}
            onIndex={setReelIndex}
            onQuiz={() => setScreen("quiz")}
          />
        )}

        {screen === "quiz" && learner && sessionId && (
          <QuestionFlow
            title={challenge ? "Challenge round" : "Today's questionnaire"}
            subtitle="Choose an answer. I will show you why."
            questions={questionsForTopic(topicId, sessionLevel, challenge)}
            sound={sound}
            reveal
            onDone={async (answers) => {
              const saved = await api<{
                score: number;
                total: number;
                percent: number;
                outcome: string;
                starsEarned: number;
                nextLevel: Level;
                weak: { skill: string; label: string }[];
                topicTitle: string;
                openedNext: boolean;
                graded: Graded[];
              }>(`/api/learners/${learner.id}/results`, {
                method: "POST",
                body: JSON.stringify({ sessionId, level: sessionLevel, challenge, answers }),
              });
              setResult(saved);
              await refreshProgress(learner.id);
              setScreen("results");
            }}
          />
        )}

        {screen === "results" && learner && result && (
          <Results
            learner={learner}
            result={result}
            onHome={() => setScreen("home")}
            onProgress={() => setScreen("progress")}
            onChallenge={async () => {
              const started = await api<{ sessionId: string }>(`/api/learners/${learner.id}/sessions`, {
                method: "POST",
                body: JSON.stringify({ level: sessionLevel, topic: topicId }),
              });
              setSessionId(started.sessionId);
              setChallenge(true);
              setScreen("quiz");
            }}
            onReteach={async () => {
              setChallenge(false);
              setSessionLevel(result.nextLevel);
              const started = await api<{ sessionId: string }>(`/api/learners/${learner.id}/sessions`, {
                method: "POST",
                body: JSON.stringify({ level: result.nextLevel, topic: topicId }),
              });
              setSessionId(started.sessionId);
              setReelIndex(0);
              setScreen("lesson");
            }}
          />
        )}

        {screen === "progress" && learner && progress && (
          <ProgressView learner={learner} progress={progress} onBack={() => setScreen("home")} />
        )}
      </main>
    </div>
  );
}

function Profiles({
  learners,
  account,
  onPick,
  onCreate,
}: {
  learners: Learner[];
  account: { name: string; email: string; simulated: boolean } | null;
  onPick: (learner: Learner) => void;
  onCreate: () => void;
}) {
  return (
    <section className="panel">
      <p className="eyebrow">Who is learning today?</p>
      <h1>Pick your picture</h1>
      <p className="lead">Each child gets a profile under the signed-in email, so stars and the next lesson stay with that account.</p>
      {account?.email ? (
        <p className="account-note">
          Progress is saved for {account.email}.
          {account.simulated ? " This preview uses a practice sign-in, not a real account." : " Sign in with that email, including a Gmail address, to come back to the same progress."}
        </p>
      ) : (
        <p className="account-note">Sign in with your email to keep each child&apos;s progress.</p>
      )}
      <div className="learner-grid">
        {learners.map((item) => (
          <button key={item.id} className="learner-card" type="button" onClick={() => onPick(item)}>
            <span className="avatar">{AVATAR_EMOJI[item.avatar] ?? "⭐"}</span>
            <strong>{item.name}</strong>
            <span>Grade {item.grade}</span>
          </button>
        ))}
        <button className="learner-card add" type="button" onClick={onCreate}>
          <span className="avatar">＋</span>
          <strong>New learner</strong>
          <span>Name, picture, grade</span>
        </button>
      </div>
    </section>
  );
}

function CreateProfile({
  onCancel,
  onCreated,
  onError,
}: {
  onCancel: () => void;
  onCreated: (learner: Learner) => Promise<void>;
  onError: (message: string) => void;
}) {
  const [name, setName] = useState("");
  const [avatar, setAvatar] = useState("fox");
  const [grade, setGrade] = useState(3);
  const [busy, setBusy] = useState(false);

  return (
    <section className="panel">
      <p className="eyebrow">New learner</p>
      <h1>Make a profile</h1>
      <label className="field">
        First name
        <input value={name} maxLength={24} onChange={(event) => setName(event.target.value)} placeholder="Mira" />
      </label>
      <p className="field-label">Picture</p>
      <div className="avatar-row">
        {AVATARS.map((item) => (
          <button
            key={item.id}
            type="button"
            className={avatar === item.id ? "pick on" : "pick"}
            onClick={() => setAvatar(item.id)}
          >
            <span>{item.emoji}</span>
            {item.label}
          </button>
        ))}
      </div>
      <p className="field-label">Grade</p>
      <div className="grade-row">
        {[1, 2, 3, 4, 5, 6, 7, 8].map((value) => (
          <button
            key={value}
            type="button"
            className={grade === value ? "grade on" : "grade"}
            onClick={() => setGrade(value)}
          >
            {value}
          </button>
        ))}
      </div>
      <div className="actions">
        <button className="ghost" type="button" onClick={onCancel}>
          Back
        </button>
        <button
          className="primary"
          type="button"
          disabled={busy}
          onClick={async () => {
            setBusy(true);
            onError("");
            try {
              const created = await api<{ learner: Learner }>("/api/learners", {
                method: "POST",
                body: JSON.stringify({ name, avatar, grade }),
              });
              await onCreated(created.learner);
            } catch (err) {
              onError(err instanceof Error ? err.message : "Could not save the profile.");
            } finally {
              setBusy(false);
            }
          }}
        >
          Start learning
        </button>
      </div>
    </section>
  );
}

function Home({
  learner,
  progress,
  onStart,
  onProgress,
  onSwitch,
}: {
  learner: Learner;
  progress: ProgressPayload | null;
  onStart: (topicId: string) => void;
  onProgress: () => void;
  onSwitch: () => void;
}) {
  const current = progress?.ladder.find((topic) => topic.id === progress.currentTopicId) ?? progress?.ladder[0];
  return (
    <section className="panel home">
      <div className="hello">
        <span className="avatar big">{AVATAR_EMOJI[learner.avatar] ?? "⭐"}</span>
        <div>
          <p className="eyebrow">Hello, {learner.name}</p>
          <h1>Today we learn {current?.title ?? "lines and segments"}</h1>
        </div>
      </div>
      <article className="topic-card">
        <p className="eyebrow">Maths · Grade {learner.grade} path</p>
        <h2>{current?.title ?? "Lines and segments"}</h2>
        <p>{current?.idea ?? "One topic at a time. The next topic opens when this one is steady."}</p>
        <div className="stat-row">
          <div>
            <strong>{progress?.stars ?? 0}</strong>
            <span>Stars</span>
          </div>
          <div>
            <strong>{current?.progress ? LEVEL_COPY[current.progress.level].name : "New"}</strong>
            <span>Level</span>
          </div>
          <div>
            <strong>{current?.progress?.mastery ?? 0}%</strong>
            <span>Mastery</span>
          </div>
        </div>
        <button className="primary wide" type="button" onClick={() => current && onStart(current.id)}>
          {current?.progress ? "Start today's lesson" : "Start with a quick check"}
        </button>
      </article>
      <div className="path-list">
        {(progress?.ladder ?? []).map((topic) => (
          <button
            key={topic.id}
            type="button"
            className={topic.unlocked ? "path-card" : "path-card locked-card"}
            onClick={() => topic.unlocked && onStart(topic.id)}
            disabled={!topic.unlocked}
          >
            <strong>
              {topic.order}. {topic.title}
            </strong>
            <span>
              {topic.unlocked
                ? topic.progress
                  ? `${topic.progress.mastery}% · ${LEVEL_COPY[topic.progress.level].name}`
                  : "Ready for a quick check"
                : topic.lockReason}
            </span>
          </button>
        ))}
      </div>
      <div className="actions">
        <button className="ghost" type="button" onClick={onSwitch}>
          Switch learner
        </button>
        <button className="ghost" type="button" onClick={onProgress}>
          See progress
        </button>
      </div>
    </section>
  );
}

function Lesson({
  learner,
  topicId,
  level,
  reels,
  index,
  sound,
  onIndex,
  onQuiz,
}: {
  learner: Learner;
  topicId: string;
  level: Level;
  reels: Reel[];
  index: number;
  sound: boolean;
  onIndex: (index: number) => void;
  onQuiz: () => void;
}) {
  const touchStart = useRef<number | null>(null);
  const [litSides, setLitSides] = useState(0);
  const [spin, setSpin] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [helpNote, setHelpNote] = useState("");
  const [teacherOpen, setTeacherOpen] = useState(false);
  const reel = reels[index] ?? reels[0];

  useEffect(() => {
    setLitSides(0);
    setSpin(0);
    setHelpNote("");
  }, [index]);

  useEffect(() => {
    if (!sound || !reel) return;
    speak(reel.narration);
    return () => window.speechSynthesis?.cancel();
  }, [reel, sound]);

  const checkpoint = reel?.checkpoint;
  const checkpointAnswer = checkpoint ? answers[checkpoint.id] : undefined;
  const blocked = Boolean(checkpoint && !checkpointAnswer);

  function go(next: number) {
    if (blocked && next > index) return;
    onIndex(Math.max(0, Math.min(reels.length - 1, next)));
    setLitSides(0);
  }

  return (
    <section className="lesson">
      <div className="lesson-meta">
        <span>
          Card {index + 1} of {reels.length}
        </span>
        <span>{LEVEL_COPY[level].name} path</span>
      </div>
      <article
        className="reel"
        style={{ ["--accent" as string]: reel.accent }}
        onTouchStart={(event) => {
          touchStart.current = event.changedTouches[0]?.clientY ?? null;
        }}
        onTouchEnd={(event) => {
          const start = touchStart.current;
          const end = event.changedTouches[0]?.clientY;
          touchStart.current = null;
          if (start == null || end == null) return;
          const delta = start - end;
          if (delta > 50) go(index + 1);
          if (delta < -50) go(index - 1);
        }}
      >
        <div className="reel-copy">
          <p className="eyebrow">{reel.kicker}</p>
          <h2>{reel.title}</h2>
          <p className="caption">{reel.caption}</p>
          {reel.interact === "spot-triangle" && <p className="hint">Find the shape with 3 straight sides.</p>}
          {reel.interact === "pick-family" && <p className="hint">Compare the side lengths before you name the family.</p>}
          <p className="hint swipe-hint">Swipe up for the next card, or use Next card.</p>
        </div>
        <div className="reel-stage">
          <TriangleScene scene={reel.scene} spin={spin} litSides={litSides} />
          {reel.interact === "count-sides" && (
            <button className="chip" type="button" onClick={() => setLitSides((value) => Math.min(3, value + 1))}>
              Light the next side
            </button>
          )}
          {reel.interact === "spin" && (
            <button className="chip" type="button" onClick={() => setSpin((value) => (value + 60) % 360)}>
              Turn the triangle
            </button>
          )}
          {reel.checkpoint && (
            <Checkpoint
              question={reel.checkpoint}
              chosen={answers[reel.checkpoint.id]}
              onChoose={(choiceId) => {
                setAnswers((current) => ({ ...current, [reel.checkpoint!.id]: choiceId }));
                if (choiceId !== reel.checkpoint!.answerId) {
                  setHelpNote("That one was tricky. Read the hint, or ask the teacher before the next card.");
                } else {
                  setHelpNote("");
                }
                if (sound) speak(choiceId === reel.checkpoint!.answerId ? reel.checkpoint!.explain : reel.checkpoint!.hint);
              }}
            />
          )}
        </div>
      </article>
      <div className="lesson-bar">
        <button className="ghost" type="button" onClick={() => go(index - 1)} disabled={index === 0}>
          Back
        </button>
        <button className="ghost" type="button" onClick={() => sound && reel && speak(reel.narration)}>
          Hear it
        </button>
        <button className="primary" type="button" onClick={() => setTeacherOpen(true)}>
          Ask teacher
        </button>
        {index < reels.length - 1 ? (
          <button className="primary" type="button" onClick={() => go(index + 1)} disabled={blocked}>
            Next card
          </button>
        ) : (
          <button className="primary" type="button" onClick={onQuiz} disabled={blocked}>
            Start quiz
          </button>
        )}
      </div>
      {blocked && <p className="hint center">Try the check on this card, then keep going.</p>}
      {helpNote && <p className="hint center">{helpNote}</p>}
      {teacherOpen && reel && (
        <TeacherSheet
          learner={learner}
          topicId={topicId}
          level={level}
          reel={reel}
          onClose={() => setTeacherOpen(false)}
        />
      )}
    </section>
  );
}

function Checkpoint({
  question,
  chosen,
  onChoose,
}: {
  question: Question;
  chosen?: string;
  onChoose: (choiceId: string) => void;
}) {
  return (
    <div className="checkpoint">
      <p>{question.prompt}</p>
      <div className="choice-col">
        {question.choices.map((choice) => {
          const state = !chosen ? "" : choice.id === question.answerId ? "good" : choice.id === chosen ? "bad" : "";
          return (
            <button key={choice.id} type="button" className={`choice ${state}`} onClick={() => !chosen && onChoose(choice.id)}>
              {choice.label}
            </button>
          );
        })}
      </div>
      {chosen && <p className="explain">{chosen === question.answerId ? question.explain : question.hint}</p>}
    </div>
  );
}

function TeacherSheet({
  learner,
  topicId,
  level,
  reel,
  onClose,
}: {
  learner: Learner;
  topicId: string;
  level: Level;
  reel: Reel;
  onClose: () => void;
}) {
  const [message, setMessage] = useState("");
  const [turns, setTurns] = useState<{ reply: string; askBack: string }[]>([]);
  const [busy, setBusy] = useState(false);

  async function send(text: string) {
    setBusy(true);
    try {
      const turn = await api<{ reply: string; askBack: string }>("/api/teacher", {
        method: "POST",
        body: JSON.stringify({ message: text, level, reelId: reel.id, learnerId: learner.id, topic: topicId }),
      });
      setTurns((list) => [...list, turn]);
      setMessage("");
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="sheet" role="dialog" aria-label="Ask the teacher">
      <div className="sheet-card">
        <div className="sheet-head">
          <Mascot size={54} />
          <div>
            <strong>Tri, your teacher</strong>
            <span>Ask about this card</span>
          </div>
          <button className="ghost" type="button" onClick={onClose}>
            Close
          </button>
        </div>
        <div className="quick-row">
          {["Say it simpler", "Show me an example", "Why is that true?"].map((prompt) => (
            <button key={prompt} className="chip" type="button" onClick={() => send(prompt)} disabled={busy}>
              {prompt}
            </button>
          ))}
        </div>
        <div className="chat">
          {turns.length === 0 && <p className="hint">I can slow down, give an example, or explain why.</p>}
          {turns.map((turn, index) => (
            <div key={`${turn.reply}-${index}`} className="bubble">
              <p>{turn.reply}</p>
              <p className="ask-back">{turn.askBack}</p>
            </div>
          ))}
        </div>
        <form
          className="ask-form"
          onSubmit={(event) => {
            event.preventDefault();
            if (message.trim()) void send(message);
          }}
        >
          <input
            value={message}
            maxLength={280}
            onChange={(event) => setMessage(event.target.value)}
            placeholder="Why does it have 3 sides?"
          />
          <button className="primary" type="submit" disabled={busy}>
            Ask
          </button>
        </form>
      </div>
    </div>
  );
}

function QuestionFlow({
  title,
  subtitle,
  questions,
  sound,
  reveal = false,
  doneLabel = "See results",
  onDone,
}: {
  title: string;
  subtitle: string;
  questions: Question[];
  sound: boolean;
  reveal?: boolean;
  doneLabel?: string;
  onDone: (answers: { questionId: string; choiceId: string }[]) => Promise<void>;
}) {
  const [index, setIndex] = useState(0);
  const [answers, setAnswers] = useState<{ questionId: string; choiceId: string }[]>([]);
  const [chosen, setChosen] = useState<string | null>(null);
  const [hint, setHint] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const question = questions[index];

  const progress = useMemo(() => `${index + 1} / ${questions.length}`, [index, questions.length]);

  if (!question) return null;

  return (
    <section className="panel quiz">
      <p className="eyebrow">{progress}</p>
      <h1>{title}</h1>
      <p className="lead">{subtitle}</p>
      <TriangleScene scene={question.scene} />
      <h2>{question.prompt}</h2>
      <div className="choice-col">
        {question.choices.map((choice) => {
          let state = "";
          if (chosen && reveal) state = choice.id === question.answerId ? "good" : choice.id === chosen ? "bad" : "";
          if (chosen && !reveal && choice.id === chosen) state = "picked";
          return (
            <button
              key={choice.id}
              type="button"
              className={`choice ${state}`}
              onClick={() => {
                if (chosen) return;
                setChosen(choice.id);
                if (sound) speak(reveal ? (choice.id === question.answerId ? "Yes. " + question.explain : question.explain) : "Saved.");
              }}
            >
              {choice.label}
            </button>
          );
        })}
      </div>
      {hint && <p className="explain">{question.hint}</p>}
      {chosen && reveal && <p className="explain">{question.explain}</p>}
      {error && <p className="banner">{error}</p>}
      <div className="actions">
        <button className="ghost" type="button" onClick={() => setHint(true)}>
          Hint
        </button>
        <button
          className="primary"
          type="button"
          disabled={!chosen || busy}
          onClick={async () => {
            if (!chosen) return;
            const nextAnswers = [...answers, { questionId: question.id, choiceId: chosen }];
            if (index < questions.length - 1) {
              setAnswers(nextAnswers);
              setIndex(index + 1);
              setChosen(null);
              setHint(false);
              return;
            }
            setBusy(true);
            setError("");
            try {
              await onDone(nextAnswers);
            } catch (err) {
              setError(err instanceof Error ? err.message : "Could not save answers.");
              setBusy(false);
            }
          }}
        >
          {index < questions.length - 1 ? "Next" : doneLabel}
        </button>
      </div>
    </section>
  );
}

function Results({
  learner,
  result,
  onHome,
  onProgress,
  onChallenge,
  onReteach,
}: {
  learner: Learner;
  result: {
    score: number;
    total: number;
    percent: number;
    outcome: string;
    starsEarned: number;
    nextLevel: Level;
    weak: { skill: string; label: string }[];
    topicTitle: string;
    openedNext: boolean;
  };
  onHome: () => void;
  onProgress: () => void;
  onChallenge: () => void;
  onReteach: () => void;
}) {
  const title =
    result.outcome === "challenge-ready"
      ? "Strong work"
      : result.outcome === "growing"
        ? "You are growing"
        : "Let's look again";
  return (
    <section className="panel">
      <p className="eyebrow">{learner.name}&apos;s results</p>
      <h1>{title}</h1>
      <p className="score-line">
        {result.score} of {result.total} · {result.percent}% · {result.starsEarned} new stars
      </p>
      <p className="lead">
        {result.topicTitle}. Next time this topic uses the {LEVEL_COPY[result.nextLevel].name} path.
      </p>
      {result.openedNext && (
        <p className="lead">This topic is steady. The next topic on the path is open.</p>
      )}
      {result.weak.length > 0 ? (
        <div className="weak">
          <h2>Ideas to practice</h2>
          <ul>
            {result.weak.map((item) => (
              <li key={item.skill}>{item.label}</li>
            ))}
          </ul>
        </div>
      ) : (
        <p className="lead">Every skill on this questionnaire was solid.</p>
      )}
      <div className="actions wrap">
        {result.outcome !== "challenge-ready" && (
          <button className="primary" type="button" onClick={onReteach}>
            Learn the cards again
          </button>
        )}
        {result.outcome === "challenge-ready" && (
          <button className="primary" type="button" onClick={onChallenge}>
            Try a challenge
          </button>
        )}
        <button className="ghost" type="button" onClick={onProgress}>
          Progress
        </button>
        <button className="ghost" type="button" onClick={onHome}>
          Home
        </button>
      </div>
    </section>
  );
}

function ProgressView({
  learner,
  progress,
  onBack,
}: {
  learner: Learner;
  progress: ProgressPayload;
  onBack: () => void;
}) {
  return (
    <section className="panel">
      <p className="eyebrow">Progress</p>
      <h1>{learner.name}&apos;s maths path</h1>
      <div className="stat-row">
        <div>
          <strong>{progress.stars}</strong>
          <span>Stars</span>
        </div>
        <div>
          <strong>{progress.ladder.filter((topic) => topic.unlocked).length}</strong>
          <span>Topics open</span>
        </div>
        <div>
          <strong>{progress.sessions.filter((session) => session.finished_at).length}</strong>
          <span>Lessons</span>
        </div>
      </div>
      <h2>Path</h2>
      <ul className="session-list">
        {progress.ladder.map((topic) => (
          <li key={topic.id}>
            {topic.title}: {topic.unlocked ? `${topic.progress?.mastery ?? 0}%` : "Locked"}
          </li>
        ))}
      </ul>
      <h2>Skills</h2>
      <div className="skill-list">
        {progress.skills.length === 0 && <p className="lead">Finish a questionnaire to fill this map.</p>}
        {progress.skills.map((skill) => {
          const pct = skill.attempts ? Math.round((skill.correct / skill.attempts) * 100) : 0;
          const label = skillLabel(skill.skill);
          return (
            <div key={`${skill.topic}-${skill.skill}`} className="skill">
              <div>
                <strong>{label}</strong>
                <span>
                  {skill.correct}/{skill.attempts}
                </span>
              </div>
              <div className="bar">
                <i style={{ width: `${pct}%` }} />
              </div>
            </div>
          );
        })}
      </div>
      <h2>Recent lessons</h2>
      <ul className="session-list">
        {progress.sessions.filter((session) => session.finished_at).length === 0 && <li>No finished lesson yet.</li>}
        {progress.sessions
          .filter((session) => session.finished_at)
          .map((session) => (
            <li key={session.id}>
              {session.topic} · {session.level} · {session.quiz_score}/{session.quiz_total} · {session.outcome}
            </li>
          ))}
      </ul>
      <button className="primary" type="button" onClick={onBack}>
        Back home
      </button>
    </section>
  );
}

function speak(text: string) {
  if (typeof window === "undefined" || !window.speechSynthesis) return;
  window.speechSynthesis.cancel();
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.rate = 0.96;
  utterance.pitch = 1.05;
  window.speechSynthesis.speak(utterance);
}
