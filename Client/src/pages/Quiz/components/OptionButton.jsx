import "./OptionButton.css";

function OptionButton({
  label,
  selected,
  onClick,
}) {
  return (
    <button
      className={`option-button ${
        selected ? "selected" : ""
      }`}
      onClick={onClick}
    >
      {label}
    </button>
  );
}

export default OptionButton;