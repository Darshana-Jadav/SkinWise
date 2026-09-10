import { useNavigate } from "react-router-dom";
import { useState } from "react";

import { recommendProducts } from "../../utils/recommendationEngine";
import { saveQuizResult } from "../../utils/quizStorage";

import questions from "./questions";

import ProgressBar from "./components/ProgressBar";
import QuestionCard from "./components/QuestionCard";
import NavigationButtons from "./components/NavigationButtons";
import BackButton from "../../components/BackButton/BackButton";

import "./Quiz.css";

function Quiz() {
  const navigate = useNavigate();

  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const [answers, setAnswers] = useState({
    skinType: "",
    concerns: [],
    sensitiveSkin: null,
    ageGroup: "",
    outdoorTime: "",
  });

  const question = questions[currentQuestion];

  function handleAnswer(answer) {
    setAnswers((prev) => ({
      ...prev,
      [question.key]: answer,
    }));

    setError("");
  }

  async function nextQuestion() {
    /* Skin type drives the whole match, so it cannot be skipped. */
    if (question.key === "skinType" && !answers.skinType) {
      setError("Please select your skin type to continue.");
      return;
    }

    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion((prev) => prev + 1);
      return;
    }

    try {
      setLoading(true);
      setError("");

      const data = await recommendProducts(answers);

      const result = {
        recommendations: data.recommendations,
        routine: data.routine,
        profile: data.profile,
        usedFallback: data.usedFallback,
        answers,
      };

      /* Kept so a refresh on the results page does not blank it out. */
      saveQuizResult(result);

      navigate("/recommendations", { state: result });
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Unable to generate recommendations right now. Please try again."
      );
    } finally {
      setLoading(false);
    }
  }

  function previousQuestion() {
    if (currentQuestion > 0) {
      setCurrentQuestion((prev) => prev - 1);
      setError("");
    }
  }

  return (
    <div className="quiz-page">
      <div className="quiz-container">
        <BackButton />

        <ProgressBar
          current={currentQuestion + 1}
          total={questions.length}
        />

        <QuestionCard
          question={question}
          answer={answers[question.key]}
          onSelect={handleAnswer}
        />

        {error && <p className="quiz-error">{error}</p>}

        {loading && (
          <p className="quiz-loading">
            Generating your personalized skincare routine...
          </p>
        )}

        <NavigationButtons
          isFirst={currentQuestion === 0}
          isLast={currentQuestion === questions.length - 1}
          onPrevious={previousQuestion}
          onNext={nextQuestion}
          loading={loading}
        />
      </div>
    </div>
  );
}

export default Quiz;
