"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import { QUESTION_POOL, FINAL_QUESTION, RANKS } from "./questions";

type Screen = "start" | "quiz" | "result";

type AnswerMap = Record<string, number>;

// --- utils ---
function shuffle<T>(arr: T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function clamp(n: number, min: number, max: number) {
  return Math.max(min, Math.min(max, n));
}

function pickOne<T>(arr: T[]): T | null {
  if (!arr || arr.length === 0) return null;
  return arr[Math.floor(Math.random() * arr.length)];
}

export default function Page() {
  const [screen, setScreen] = useState<Screen>("start");
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState<AnswerMap>({});
  const [quizKey, setQuizKey] = useState(0); // reset random set when increment
  const [resultNonce, setResultNonce] = useState(0); // re-pick comment on re-run

  // 9 random questions + fixed final question (always last)
  const selectedQuestions = useMemo(() => {
    const nine = shuffle(QUESTION_POOL).slice(0, 9);
    return [...nine, FINAL_QUESTION] as const;
  }, [quizKey]);

  const totalQuestions = selectedQuestions.length; // 10
  const currentQuestion = selectedQuestions[currentIndex];

  // Identify final question (yes/no style)
  const isFinalQuestion = (q: any) => q?.id === FINAL_QUESTION.id;

  // Score = sum of answered
  const totalScore = useMemo(() => {
    let sum = 0;
    for (const q of selectedQuestions) {
      const v = answers[q.id];
      if (typeof v === "number") sum += v;
    }
    return sum;
  }, [answers, selectedQuestions]);

  // Rank mapping and result image
  const { rankKey, rankName, comment } = useMemo(() => {
    // --- Negative score special handling ---
    if (totalScore < 0) {
      return {
        rankKey: "tourist",
        rankName: "観光客？",
        comment: "いやいや、あんた本八幡知らんやろ。",
      };
    }

    // Otherwise, rank by RANKS (expects: key, name, minScore, comments[])
    // RANKS should be sorted high->low minScore (as in your questions.ts)
    const found =
      RANKS.find((r: any) => totalScore >= r.minScore) ?? RANKS[RANKS.length - 1];

    const picked = pickOne(found?.comments ?? []);
    return {
      rankKey: found?.key ?? "tourist",
      rankName: found?.name ?? "観光客？",
      comment: picked ?? "",
    };
    // resultNonce is included so "同じ問題でもう一度" でもコメントが変わる
  }, [totalScore, resultNonce]);

  const resultImageByRank: Record<string, string> = {
    master: "/images/result-master.png", // 本八幡名人
    local: "/images/result-local.png",   // 地元民
    new: "/images/result-new.png",       // 新住民
    tourist: "/images/result-tourist.png", // 観光客？
    overseas: "/images/result-tourist.png", // (使わない想定だけど保険)
  };

  const resultImageSrc =
    resultImageByRank[rankKey] ?? "/images/result-tourist.png";
  
  const MOToyawataBotX = "https://x.com/motoyawata__bot";
  // --- X(Twitter) share ---
  const shareText = encodeURIComponent(
    `【本八幡チェッカー】\n` +
    `私の結果は「${rankName}」でした。\n` +
    `${comment}\n` +
    `スコア：${totalScore}点`
  );

  const shareUrl = encodeURIComponent(
    typeof window !== "undefined" ? window.location.origin : ""
  );

  const xShareLink =
    `https://twitter.com/intent/tweet?text=${shareText}` +
    `&url=${shareUrl}` +
    `&hashtags=本八幡チェッカー`;
  // --- actions ---
  const startQuiz = () => {
    setScreen("quiz");
    setCurrentIndex(0);
    setAnswers({});
    setResultNonce((n) => n + 1);
  };

  const resetAll = () => {
    // back to start, next time new random set
    setScreen("start");
    setCurrentIndex(0);
    setAnswers({});
    setQuizKey((k) => k + 1);
    setResultNonce((n) => n + 1);
  };

  const quitToStart = () => {
    // back to start without forcing new random set (doesn't matter much)
    setScreen("start");
    setCurrentIndex(0);
    setAnswers({});
    setResultNonce((n) => n + 1);
  };

  const goBack = () => {
    setCurrentIndex((i) => Math.max(0, i - 1));
  };

  const answerAndNext = (score: number) => {
    const q = currentQuestion;
    setAnswers((prev) => ({ ...prev, [q.id]: score }));

    const nextIndex = currentIndex + 1;
    if (nextIndex >= totalQuestions) {
      setScreen("result");
      setResultNonce((n) => n + 1); // ensure comment picked for this result
      return;
    }
    setCurrentIndex(nextIndex);
  };

  const restartSameSet = () => {
    // keep same selectedQuestions (no quizKey increment)
    setScreen("quiz");
    setCurrentIndex(0);
    setAnswers({});
    setResultNonce((n) => n + 1);
  };

  // --- UI components ---
  const Card = ({ children }: { children: React.ReactNode }) => (
    <div className="w-full max-w-xl rounded-2xl bg-white/90 shadow-lg ring-1 ring-black/5 p-5 sm:p-6">
      {children}
    </div>
  );

  const Button = ({
    children,
    onClick,
    variant = "primary",
    disabled = false,
    type = "button",
  }: {
    children: React.ReactNode;
    onClick?: () => void; // ★ optional に変更
    variant?: "primary" | "secondary";
    disabled?: boolean;
    type?: "button" | "submit" | "reset";
  }) => (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={[
        "w-full rounded-xl px-4 py-3 text-base font-semibold transition active:scale-[0.99] disabled:opacity-60 disabled:cursor-not-allowed",
        variant === "primary"
          ? "bg-black text-white hover:bg-black/90"
          : "bg-white text-black ring-1 ring-black/10 hover:bg-black/5",
      ].join(" ")}
    >
      {children}
    </button>
  );
  const SmallButton = ({ children, onClick, disabled = false, type = "button" }: { children: React.ReactNode; onClick?: () => void; disabled?: boolean; type?: "button" | "submit" | "reset" }) => (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className="px-2 py-1 text-xs font-medium text-neutral-600 hover:text-neutral-900 disabled:opacity-50 disabled:cursor-not-allowed"
    >
      {children}
    </button>
  );  

  // --- progress ---
  const progressLabel = `${currentIndex + 1} / ${totalQuestions}`;
  const progressPct = clamp(((currentIndex + 1) / totalQuestions) * 100, 0, 100);

  // --- render ---
  return (
    <main className="min-h-[100svh] w-full bg-gradient-to-b from-neutral-50 to-neutral-100 flex items-center justify-center px-4 py-8">
      {screen === "start" && (
        <Card>
          <div className="space-y-5">
            <div className="text-center space-y-2">
              <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
                本八幡チェッカー
              </h1>
              <p className="text-sm sm:text-base text-neutral-700">
                10問で「本八幡の馴染み度」を判定します。
              </p>
            </div>

            <div className="overflow-hidden rounded-2xl ring-1 ring-black/10 bg-white">
              <Image
                src="/images/start.png"
                alt="本八幡チェッカー スタート画像"
                width={1200}
                height={800}
                className="h-auto w-full object-cover"
                priority
              />
            </div>

            <div className="space-y-3">
              <Button onClick={startQuiz}>診断をはじめる</Button>
              <p className="text-xs text-neutral-600 text-center">
                ※問題は毎回ランダム（最後の1問だけ固定）です
              </p>
            </div>
          </div>
        </Card>
      )}

      {screen === "quiz" && (
        <Card>
          <div className="space-y-4">
            <div className="flex items-center justify-between gap-3">
              <div className="text-xs font-semibold text-neutral-600">
                {progressLabel}
              </div>
              <div className="flex items-center gap-2">
                <SmallButton onClick={goBack} disabled={currentIndex === 0}>
                  戻る
                </SmallButton>
                <SmallButton onClick={quitToStart}>やめる</SmallButton>
              </div>
            </div>

            <div className="h-2 w-full rounded-full bg-black/10 overflow-hidden">
              <div
                className="h-full bg-black transition-all"
                style={{ width: `${progressPct}%` }}
              />
            </div>

            <div className="space-y-2">
              <h2 className="text-lg sm:text-xl font-bold leading-snug">
                {currentQuestion.question}
              </h2>
              {isFinalQuestion(currentQuestion) && (
                <p className="text-xs text-neutral-600">
                  ※NOを選ぶとスコアが大きく下がります
                </p>
              )}
            </div>

            <div className="space-y-3">
              {"options" in (currentQuestion as any) ? (
                (currentQuestion as any).options.map((opt: any, idx: number) => (
                  <Button
                    key={`${(currentQuestion as any).id}-${idx}`}
                    onClick={() => answerAndNext(opt.score)}
                    variant="secondary"
                  >
                    {opt.label}
                  </Button>
                ))
              ) : (
                <div className="space-y-3">
                  <Button
                    onClick={() => answerAndNext((currentQuestion as any).yesScore)}
                    variant="secondary"
                  >
                    {(currentQuestion as any).yesLabel}
                  </Button>
                  <Button
                    onClick={() => answerAndNext((currentQuestion as any).noScore)}
                    variant="secondary"
                  >
                    {(currentQuestion as any).noLabel}
                  </Button>
                </div>
              )}
            </div>

            <div className="pt-2 text-xs text-neutral-600 flex items-center justify-between">
              <span>
                現在の合計：<span className="font-semibold">{totalScore}</span>
              </span>
              <span className="text-neutral-500">（途中経過）</span>
            </div>
          </div>
        </Card>
      )}

      {screen === "result" && (
        <Card>
          <div className="space-y-5">
            <div className="text-center space-y-2">
              <div className="text-xs font-semibold text-neutral-500">
                診断結果
              </div>
              <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
                {rankName}
              </h2>
              <p className="text-sm sm:text-base text-neutral-700">{comment}</p>
            </div>

            <div className="overflow-hidden rounded-2xl ring-1 ring-black/10 bg-white">
              <Image
                src={resultImageSrc}
                alt={`本八幡チェッカー 結果画像: ${rankName}`}
                width={1200}
                height={800}
                className="h-auto w-full object-cover"
              />
            </div>

            <div className="rounded-xl bg-black/5 p-4 text-sm text-neutral-800">
              <div className="flex items-center justify-between">
                <span className="font-semibold">あなたのスコア</span>
                <span className="font-extrabold tabular-nums">{totalScore}</span>
              </div>
              {rankKey === "tourist" && (
  <div className="mt-4 rounded-xl border border-black/10 bg-white p-4 text-sm">
    <p className="mb-2 font-semibold">
      まずは本八幡Botをフォローしよう
    </p>
    <a
      href={MOToyawataBotX}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-block text-black underline underline-offset-4 hover:opacity-70"
    >
      👉 本八幡Bot（X）
    </a>
  </div>
)}
              <div className="mt-2 text-xs text-neutral-600">
                ※スコアはシンプルに合計しています（マイナスあり）
              </div>
            </div>

            <div className="space-y-3">
              <Button
                onClick={() => {
                  // same set, but re-pick comment for fun
                  setResultNonce((n) => n + 1);
                  restartSameSet();
                }}
              >
                同じ問題でもう一度
              </Button>
              <Button onClick={resetAll} variant="secondary">
                別の問題でやり直す
              </Button>
            </div>

            <a
              href={xShareLink}
              target="_blank"
              rel="noopener noreferrer"
              className="block w-full"
            >
              <Button variant="secondary">
                Xで結果をシェアする
              </Button>
            </a>
          </div>
        </Card>
      )}
    </main>
  );
}
