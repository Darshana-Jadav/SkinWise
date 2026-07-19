import { useNavigate } from "react-router-dom";
import { recommendProducts } from "../../utils/recommendationEngine";

import { useState } from "react";

import questions from "./questions";

import ProgressBar from "./components/ProgressBar";
import QuestionCard from "./components/QuestionCard";
import NavigationButtons from "./components/NavigationButtons";

import "./Quiz.css";

function Quiz() {

  const navigate = useNavigate();
  
  const [currentQuestion, setCurrentQuestion] = useState(0);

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

  function nextQuestion() {
  if (currentQuestion < questions.length - 1) {
    setCurrentQuestion((prev) => prev + 1);
    return;
  }

  const recommendations = recommendProducts({
    skinType: answers.skinType,
    concerns: answers.concerns,
    sensitiveSkin: answers.sensitiveSkin,
  });

  navigate("/recommendations", {
    state: {
      recommendations,
      answers,
    },
  });
}

  function previousQuestion() {
    if (currentQuestion > 0) {
      setCurrentQuestion((prev) => prev - 1);
    }
  }

  return (
    <div className="quiz-page">
      <div className="quiz-container">
        <ProgressBar
          current={currentQuestion + 1}
          total={questions.length}
        />

        <QuestionCard
          question={question}
          answer={answers[question.key]}
          onSelect={handleAnswer}
        />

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