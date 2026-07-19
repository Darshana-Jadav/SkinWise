import OptionButton from "./OptionButton";
import "./QuestionCard.css";

function QuestionCard({
  question,
  answer,
  onSelect,
}) {
  const handleClick = (value) => {
    if (question.type === "single") {
      onSelect(value);
      return;
    }

    let updated = answer || [];

    if (updated.includes(value)) {
      updated = updated.filter((item) => item !== value);
    } else {
      updated = [...updated, value];
    }

    onSelect(updated);
  };

  return (
    <div className="question-card">
      <h2>{question.title}</h2>

      <div className="options-container">
        {question.options.map((option) => (
          <OptionButton
            key={option.value}
            label={option.label}
            selected={
              question.type === "single"
                ? answer === option.value
                : (answer || []).includes(option.value)
            }
            onClick={() => handleClick(option.value)}
          />
        ))}
      </div>
    </div>
  );
}

export default QuestionCard;