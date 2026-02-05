"use client";

import { useState } from "react";

type Personality = "adventurer" | "minimalist" | "healthNut" | "indulgent";

interface Question {
  question: string;
  answers: { text: string; personality: Personality }[];
}

const questions: Question[] = [
  {
    question: "How do you start your morning?",
    answers: [
      { text: "Jump out of bed ready to conquer the day", personality: "adventurer" },
      { text: "Slow, mindful stretching and deep breaths", personality: "minimalist" },
      { text: "A quick workout or yoga session", personality: "healthNut" },
      { text: "Hitting snooze and savoring every extra minute", personality: "indulgent" },
    ],
  },
  {
    question: "Pick your ideal weekend activity:",
    answers: [
      { text: "Trying a new extreme sport or adventure", personality: "adventurer" },
      { text: "Reading a book in a quiet corner", personality: "minimalist" },
      { text: "Hiking or a farmers market trip", personality: "healthNut" },
      { text: "Brunch with friends at a cozy cafe", personality: "indulgent" },
    ],
  },
  {
    question: "What's your approach to trying new things?",
    answers: [
      { text: "Always first in line - bring it on!", personality: "adventurer" },
      { text: "I prefer what I know works well", personality: "minimalist" },
      { text: "If it's good for me, I'm interested", personality: "healthNut" },
      { text: "Only if it promises to be delicious or fun", personality: "indulgent" },
    ],
  },
  {
    question: "How would friends describe you?",
    answers: [
      { text: "Bold and fearless", personality: "adventurer" },
      { text: "Calm and thoughtful", personality: "minimalist" },
      { text: "Health-conscious and disciplined", personality: "healthNut" },
      { text: "Fun-loving and generous", personality: "indulgent" },
    ],
  },
  {
    question: "What matters most in your daily routine?",
    answers: [
      { text: "Excitement and variety", personality: "adventurer" },
      { text: "Simplicity and focus", personality: "minimalist" },
      { text: "Balance and wellness", personality: "healthNut" },
      { text: "Comfort and enjoyment", personality: "indulgent" },
    ],
  },
];

const results: Record<Personality, { name: string; coffee: string; tagline: string }> = {
  adventurer: {
    name: "The Bold Adventurer",
    coffee: "Double Espresso",
    tagline: "Life's too short for weak coffee. You take yours strong, fast, and ready to fuel your next big move.",
  },
  minimalist: {
    name: "The Zen Minimalist",
    coffee: "Black Coffee, Single Origin",
    tagline: "Pure, simple, intentional. You appreciate the beauty in simplicity and savor every mindful sip.",
  },
  healthNut: {
    name: "The Health Nut",
    coffee: "Oat Milk Americano",
    tagline: "Balance in all things. Your coffee is clean, plant-powered, and perfectly aligned with your wellness goals.",
  },
  indulgent: {
    name: "The Indulgent Treat",
    coffee: "Mocha with Whip",
    tagline: "Life is meant to be enjoyed. Your coffee is a daily celebration of sweetness and comfort.",
  },
};

export default function Home() {
  const [screen, setScreen] = useState<"start" | "quiz" | "results">("start");
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [scores, setScores] = useState<Record<Personality, number>>({
    adventurer: 0,
    minimalist: 0,
    healthNut: 0,
    indulgent: 0,
  });

  const handleStart = () => {
    setScreen("quiz");
    setCurrentQuestion(0);
    setScores({ adventurer: 0, minimalist: 0, healthNut: 0, indulgent: 0 });
  };

  const handleAnswer = (personality: Personality) => {
    const newScores = { ...scores, [personality]: scores[personality] + 1 };
    setScores(newScores);

    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
    } else {
      setScreen("results");
    }
  };

  const getResult = (): Personality => {
    return Object.entries(scores).reduce((a, b) => (b[1] > a[1] ? b : a))[0] as Personality;
  };

  const handleRestart = () => {
    setScreen("start");
    setCurrentQuestion(0);
    setScores({ adventurer: 0, minimalist: 0, healthNut: 0, indulgent: 0 });
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-6">
      <div className="w-full max-w-xl">
        {screen === "start" && (
          <div className="card text-center">
            <h1 className="text-4xl font-bold mb-4" style={{ color: "var(--brown-dark)" }}>
              Coffee Personality Quiz
            </h1>
            <p className="text-lg mb-8" style={{ color: "var(--brown-medium)" }}>
              Discover your perfect coffee match based on your personality
            </p>
            <button onClick={handleStart} className="btn-primary">
              Start Quiz
            </button>
          </div>
        )}

        {screen === "quiz" && (
          <div className="card">
            <div className="flex justify-center gap-3 mb-8">
              {questions.map((_, index) => (
                <div
                  key={index}
                  className={`progress-dot ${
                    index === currentQuestion
                      ? "active"
                      : index < currentQuestion
                      ? "completed"
                      : ""
                  }`}
                />
              ))}
            </div>

            <p className="text-sm font-medium mb-2" style={{ color: "var(--brown-light)" }}>
              Question {currentQuestion + 1} of {questions.length}
            </p>

            <h2 className="text-2xl font-bold mb-6" style={{ color: "var(--brown-dark)" }}>
              {questions[currentQuestion].question}
            </h2>

            <div className="flex flex-col gap-3">
              {questions[currentQuestion].answers.map((answer, index) => (
                <button
                  key={index}
                  onClick={() => handleAnswer(answer.personality)}
                  className="answer-btn"
                >
                  {answer.text}
                </button>
              ))}
            </div>
          </div>
        )}

        {screen === "results" && (
          <div className="card text-center">
            <p className="text-sm font-medium mb-2" style={{ color: "var(--brown-light)" }}>
              Your coffee personality is...
            </p>

            <h1 className="text-3xl font-bold mb-2" style={{ color: "var(--brown-dark)" }}>
              {results[getResult()].name}
            </h1>

            <h2 className="text-2xl font-semibold mb-6" style={{ color: "var(--brown-medium)" }}>
              {results[getResult()].coffee}
            </h2>

            <p className="text-lg mb-8" style={{ color: "var(--brown-dark)" }}>
              {results[getResult()].tagline}
            </p>

            <button onClick={handleRestart} className="btn-primary">
              Take Quiz Again
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
