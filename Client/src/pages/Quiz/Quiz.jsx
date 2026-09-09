import { useNavigate } from "react-router-dom";
import { useState } from "react";

import { recommendProducts } from "../../utils/recommendationEngine";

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

  const [answers, setAnswers] = useState({
    skinType: "",
    concerns: [],
    sensitiveSkin: false,
    ageGroup: "",
    outdoorTime: "",
  });

  const question = questions[currentQuestion];

  function handleAnswer(answer) {
    setAnswers((prev) => ({
      ...prev,
      [question.key]: answer,
    }));
  }

  async function nextQuestion() {
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion((prev) => prev + 1);
      return;
    }

    try {
      setLoading(true);

      const data = await recommendProducts({
        skinType: answers.skinType,
        concerns: answers.concerns,
        sensitiveSkin: answers.sensitiveSkin,
      });

      navigate("/recommendations", {
        state: {
          recommendations: data.recommendations,
          routine: data.routine,
          answers,
        },
      });
    } catch (err) {
      console.error(err);
      alert("Unable to generate recommendations.");
    } finally {
      setLoading(false);
    }
  }

  function previousQuestion() {
    if (currentQuestion > 0) {
      setCurrentQuestion((prev) => prev - 1);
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

        {loading && (
          <p
            style={{
              textAlign: "center",
              marginTop: "15px",
              fontWeight: "600",
            }}
          >
            Generating your personalized skincare routine...
          </p>
        )}

        <NavigationButtons
          isFirst={currentQuestion === 0}
          isLast={currentQuestion === questions.length - 1}
          onPrevious={previousQuestion}
          onNext={nextQuestion}
        />
      </div>
    </div>
  );
}

export default Quiz;